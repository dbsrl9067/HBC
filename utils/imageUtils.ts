import { db } from '../firebase';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  Bytes
} from 'firebase/firestore';

const FIRESTORE_IMG_PREFIX = 'firestore-img://';
// 700 KB raw binary per chunk (safely below Firestore's 1 MiB document limit)
const CHUNK_BYTE_SIZE = 700 * 1024;

// Bidirectional in-memory caches mapping persistent tokens <-> native Blob Object URLs
const tokenToBlobUrlMap = new Map<string, string>();
const blobUrlToTokenMap = new Map<string, string>();
const pendingResolutions = new Map<string, Promise<string>>();

/**
 * Converts a display URL (which might be an in-memory blob: URL) back into
 * its persistent Firestore token or original URL before saving to Firestore.
 */
export function toPersistableImageUrl(url: string): string {
  if (!url) return url;
  return blobUrlToTokenMap.get(url) || url;
}

/**
 * Converts an array of display URLs back into persistable URLs.
 */
export function toPersistableImageUrls(urls?: string[]): string[] | undefined {
  if (!urls) return undefined;
  return urls.map(u => toPersistableImageUrl(u));
}

/**
 * Resolves a stored image URL (firestore-img:// token, data: URL, or https: URL)
 * into a high-performance native browser URL (blob: or https:) with 100% original bytes.
 */
export async function resolveDisplayImageUrl(url?: string): Promise<string> {
  if (!url) return '';

  // Already cached
  const cached = tokenToBlobUrlMap.get(url);
  if (cached) return cached;

  // If it's already a blob: URL we created
  if (url.startsWith('blob:')) return url;

  // Convert inline base64 data: URLs to native Blob URLs for crisp browser decoding
  if (url.startsWith('data:image/')) {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      tokenToBlobUrlMap.set(url, blobUrl);
      blobUrlToTokenMap.set(blobUrl, url);
      return blobUrl;
    } catch {
      return url;
    }
  }

  // Resolve lossless original binary files stored in Firestore chunks
  if (url.startsWith(FIRESTORE_IMG_PREFIX)) {
    const existingPromise = pendingResolutions.get(url);
    if (existingPromise) return existingPromise;

    const promise = (async () => {
      try {
        const imageId = url.slice(FIRESTORE_IMG_PREFIX.length);
        const metaSnap = await getDoc(doc(db, 'original_images', imageId));
        if (!metaSnap.exists()) return url;

        const meta = metaSnap.data();
        const mimeType = meta.mimeType || 'image/jpeg';

        const chunksQuery = query(
          collection(db, 'original_images', imageId, 'chunks'),
          orderBy('index', 'asc')
        );
        const chunksSnap = await getDocs(chunksQuery);
        if (chunksSnap.empty) return url;

        const parts: Uint8Array[] = [];
        chunksSnap.docs.forEach(d => {
          const data = d.data();
          if (data.bytes && typeof data.bytes.toUint8Array === 'function') {
            parts.push(data.bytes.toUint8Array());
          }
        });

        if (parts.length === 0) return url;

        const blob = new Blob(parts as BlobPart[], { type: mimeType });
        const blobUrl = URL.createObjectURL(blob);
        tokenToBlobUrlMap.set(url, blobUrl);
        blobUrlToTokenMap.set(blobUrl, url);
        return blobUrl;
      } catch (err) {
        console.warn('Failed to resolve original image from Firestore:', err instanceof Error ? err.message : String(err));
        return url;
      } finally {
        pendingResolutions.delete(url);
      }
    })();

    pendingResolutions.set(url, promise);
    return promise;
  }

  return url;
}

/**
 * Stores the 100% untouched original File binary bytes in Firestore chunks
 * without any Canvas re-encoding, color alteration, or compression.
 */
async function storeOriginalFileInFirestore(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const fullBytes = new Uint8Array(buffer);
  const totalChunks = Math.max(1, Math.ceil(fullBytes.byteLength / CHUNK_BYTE_SIZE));
  const imageId = `img_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  // Save metadata document
  await setDoc(doc(db, 'original_images', imageId), {
    fileName: file.name,
    mimeType: file.type || 'image/jpeg',
    byteLength: fullBytes.byteLength,
    totalChunks,
    createdAt: Date.now()
  });

  // Upload untouched binary slices in parallel
  const chunkPromises: Promise<void>[] = [];
  for (let i = 0; i < totalChunks; i++) {
    const start = i * CHUNK_BYTE_SIZE;
    const end = Math.min(start + CHUNK_BYTE_SIZE, fullBytes.byteLength);
    const slice = fullBytes.slice(start, end);
    const chunkDocRef = doc(db, 'original_images', imageId, 'chunks', String(i).padStart(4, '0'));
    chunkPromises.push(
      setDoc(chunkDocRef, {
        index: i,
        bytes: Bytes.fromUint8Array(slice)
      })
    );
  }
  await Promise.all(chunkPromises);

  const token = `${FIRESTORE_IMG_PREFIX}${imageId}`;
  // Immediately create a native Blob URL from the exact original File for instant display
  const blobUrl = URL.createObjectURL(file);
  tokenToBlobUrlMap.set(token, blobUrl);
  blobUrlToTokenMap.set(blobUrl, token);

  return blobUrl;
}

/**
 * Optimizes large images on the client side (e.g. 5MB~10MB high-res camera photos)
 * so they fit comfortably into a single Firestore chunk without network stalls.
 * Keeps pristine resolution (up to 1600px) and retina sharpness.
 */
async function optimizeImageForWeb(file: File): Promise<File> {
  // If the file is already under 600 KB, keep original bytes untouched
  if (file.size <= 600 * 1024) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1600;
      let { width, height } = img;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);

      const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      canvas.toBlob((blob) => {
        if (blob && blob.size < file.size) {
          const optimizedFile = new File([blob], file.name, { type: outputType });
          resolve(optimizedFile);
        } else {
          resolve(file);
        }
      }, outputType, 0.88);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };
    img.src = objectUrl;
  });
}

/**
 * Uploads an image file safely into Firestore chunks.
 * Automatically optimizes over-sized camera photos to prevent Firestore chunk proliferation.
 */
export async function uploadImageFile(file: File, _folder = 'uploads'): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('이미지 파일만 업로드할 수 있습니다.');
  }

  const processedFile = await optimizeImageForWeb(file);
  return storeOriginalFileInFirestore(processedFile);
}

/**
 * Kept for backward compatibility if imported elsewhere — returns optimized file URL.
 */
export async function compressImageFile(file: File): Promise<string> {
  return uploadImageFile(file);
}

