import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut, 
  updatePassword,
  User 
} from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  writeBatch, 
  setDoc,
  query,
  orderBy,
  getDocs,
  getDoc
} from 'firebase/firestore';
import { NEWS, MEMBERS, PUBLICATIONS, RESEARCH_AREAS } from '../constants';
import { Member, NewsItem, Publication, ResearchArea } from '../types';
import {
  resolveDisplayImageUrl,
  toPersistableImageUrl,
  toPersistableImageUrls
} from '../utils/imageUtils';

interface LabContextType {
  isAdmin: boolean;
  currentUser: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  changePassword: (newPassword: string) => Promise<{ success: boolean; error?: string }>;
  
  homeImage: string;
  updateHomeImage: (url: string) => void;

  news: NewsItem[];
  addNews: (item: NewsItem) => void;
  updateNews: (id: string, item: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;
  
  members: Member[];
  addMember: (member: Member) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  
  publications: Publication[];
  addPublication: (pub: Publication) => void;
  updatePublication: (id: string, pub: Partial<Publication>) => void;
  deletePublication: (id: string) => void;
  
  researchAreas: ResearchArea[];
  addResearchArea: (area: ResearchArea) => void;
  updateResearchArea: (id: string, area: Partial<ResearchArea>) => void;
  deleteResearchArea: (id: string) => void;
  
  resetData: () => Promise<boolean>;
  syncDefaults: () => Promise<boolean>;
}

const LabContext = createContext<LabContextType | undefined>(undefined);

export const LabProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [homeImage, setHomeImage] = useState<string>('https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=80');
  const [news, setNews] = useState<NewsItem[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [researchAreas, setResearchAreas] = useState<ResearchArea[]>([]);

  // Subscribe to Firebase Data
  useEffect(() => {
    // Settings (Home Image)
    const unsubSettings = onSnapshot(doc(db, "settings", "general"), async (docSnap) => {
      if (docSnap.exists()) {
        const rawUrl = docSnap.data().homeImage;
        if (rawUrl) {
          const cleaned = rawUrl.replace('?grayscale', '');
          const resolved = await resolveDisplayImageUrl(cleaned);
          setHomeImage(resolved);
        }
      }
    });

    // Firebase Auth State Listener
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setIsAdmin(!!user);
      setCurrentUser(user);
    });

    // News (Ordered by date)
    const qNews = query(collection(db, "news"), orderBy("date", "desc"));
    const unsubNews = onSnapshot(qNews, async (snapshot) => {
      const rawItems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as NewsItem));
      const resolvedItems = await Promise.all(
        rawItems.map(async (item) => {
          const resolvedImageUrl = item.imageUrl ? await resolveDisplayImageUrl(item.imageUrl) : item.imageUrl;
          const resolvedImageUrls = item.imageUrls
            ? await Promise.all(item.imageUrls.map(u => resolveDisplayImageUrl(u)))
            : item.imageUrls;
          return {
            ...item,
            imageUrl: resolvedImageUrl,
            imageUrls: resolvedImageUrls
          };
        })
      );
      setNews(resolvedItems);
    });

    // Members
    // Note: Firestore doesn't guarantee order without a sort field. 
    // For now we rely on client-side filtering/rendering order in the component.
    const unsubMembers = onSnapshot(collection(db, "members"), async (snapshot) => {
      const rawMembers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Member));
      const resolvedMembers = await Promise.all(
        rawMembers.map(async (m) => ({
          ...m,
          imageUrl: m.imageUrl ? await resolveDisplayImageUrl(m.imageUrl) : m.imageUrl
        }))
      );
      setMembers(resolvedMembers);
    });

    // Publications (Ordered by year)
    const qPubs = query(collection(db, "publications"), orderBy("year", "desc"));
    const unsubPubs = onSnapshot(qPubs, (snapshot) => {
      setPublications(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Publication)));
    });

    // Research Areas
    const unsubResearch = onSnapshot(collection(db, "research_areas"), async (snapshot) => {
      const rawAreas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ResearchArea));
      const resolvedAreas = await Promise.all(
        rawAreas.map(async (a) => ({
          ...a,
          imageUrl: a.imageUrl ? await resolveDisplayImageUrl(a.imageUrl) : a.imageUrl
        }))
      );
      setResearchAreas(resolvedAreas);
    });

    return () => {
      unsubSettings();
      unsubAuth();
      unsubNews();
      unsubMembers();
      unsubPubs();
      unsubResearch();
    };
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { success: true };
    } catch (err: any) {
      console.error("Firebase auth login error:", err);
      let errorMsg = "로그인에 실패했습니다.";
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        errorMsg = "이메일 또는 비밀번호가 올바르지 않습니다.";
      } else if (err.code === 'auth/invalid-email') {
        errorMsg = "올바른 이메일 형식을 입력해 주세요.";
      } else if (err.code === 'auth/too-many-requests') {
        errorMsg = "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.";
      } else if (err.message) {
        errorMsg = err.message;
      }
      return { success: false, error: errorMsg };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const changePassword = async (newPassword: string): Promise<{ success: boolean; error?: string }> => {
    if (!auth.currentUser) {
      return { success: false, error: "관리자로 로그인되어 있지 않습니다." };
    }
    try {
      await updatePassword(auth.currentUser, newPassword);
      return { success: true };
    } catch (err: any) {
      console.error("Password change error:", err);
      if (err.code === 'auth/requires-recent-login') {
        return { success: false, error: "보안상 안전을 위해 재로그인 후 다시 시도해 주세요." };
      }
      return { success: false, error: err?.message || "비밀번호 변경에 실패했습니다." };
    }
  };

  // --- Firestore Actions ---

  const updateHomeImage = async (url: string) => {
    const cleaned = toPersistableImageUrl(url.replace('?grayscale', ''));
    await setDoc(doc(db, "settings", "general"), { homeImage: cleaned }, { merge: true });
  };

  const addNews = async (item: NewsItem) => {
    const { id, ...data } = item; // Let Firestore generate ID
    const persistableData = {
      ...data,
      imageUrl: data.imageUrl ? toPersistableImageUrl(data.imageUrl) : data.imageUrl,
      imageUrls: data.imageUrls ? toPersistableImageUrls(data.imageUrls) : data.imageUrls
    };
    const cleanData: any = Object.fromEntries(
      Object.entries(persistableData).filter(([_, v]) => v !== undefined)
    );
    if (!cleanData.date || typeof cleanData.date !== 'string' || !cleanData.date.trim()) {
      cleanData.date = new Date().toISOString().split('T')[0].replace(/-/g, '.');
    }
    await addDoc(collection(db, "news"), cleanData);
  };
  const updateNews = async (id: string, item: Partial<NewsItem>) => {
    const persistableItem: any = {
      ...item,
      ...(item.imageUrl !== undefined ? { imageUrl: toPersistableImageUrl(item.imageUrl) } : {}),
      ...(item.imageUrls !== undefined ? { imageUrls: toPersistableImageUrls(item.imageUrls) } : {})
    };
    // Remove UI-only helper field 'images' if present
    delete persistableItem.images;
    const cleanItem = Object.fromEntries(
      Object.entries(persistableItem).filter(([_, v]) => v !== undefined)
    );
    await updateDoc(doc(db, "news", id), cleanItem);
  };
  const deleteNews = async (id: string) => {
    await deleteDoc(doc(db, "news", id));
  };

  const addMember = async (member: Member) => {
    const { id, ...data } = member;
    const persistableData = {
      ...data,
      imageUrl: data.imageUrl ? toPersistableImageUrl(data.imageUrl) : data.imageUrl
    };
    await addDoc(collection(db, "members"), persistableData);
  };
  const updateMember = async (id: string, member: Partial<Member>) => {
    const persistableMember = {
      ...member,
      ...(member.imageUrl !== undefined ? { imageUrl: toPersistableImageUrl(member.imageUrl) } : {})
    };
    await updateDoc(doc(db, "members", id), persistableMember);
  };
  const deleteMember = async (id: string) => {
    await deleteDoc(doc(db, "members", id));
  };

  const addPublication = async (pub: Publication) => {
    const { id, ...data } = pub;
    await addDoc(collection(db, "publications"), data);
  };
  const updatePublication = async (id: string, pub: Partial<Publication>) => {
    await updateDoc(doc(db, "publications", id), pub);
  };
  const deletePublication = async (id: string) => {
    await deleteDoc(doc(db, "publications", id));
  };

  const addResearchArea = async (area: ResearchArea) => {
    const { id, ...data } = area;
    const persistableArea = {
      ...data,
      imageUrl: data.imageUrl ? toPersistableImageUrl(data.imageUrl) : data.imageUrl
    };
    await addDoc(collection(db, "research_areas"), persistableArea);
  };
  const updateResearchArea = async (id: string, area: Partial<ResearchArea>) => {
    const persistableArea = {
      ...area,
      ...(area.imageUrl !== undefined ? { imageUrl: toPersistableImageUrl(area.imageUrl) } : {})
    };
    await updateDoc(doc(db, "research_areas", id), persistableArea);
  };
  const deleteResearchArea = async (id: string) => {
    await deleteDoc(doc(db, "research_areas", id));
  };

  const resetData = async (): Promise<boolean> => {
    try {
      // Helper to clear collection
      const clearCollection = async (name: string) => {
        const snapshot = await getDocs(collection(db, name));
        if (snapshot.empty) return; // Skip if empty to avoid empty batch commit
        
        const batch = writeBatch(db);
        snapshot.docs.forEach((doc) => {
          batch.delete(doc.ref);
        });
        await batch.commit();
      }

      // 1. Clear all collections
      await Promise.all([
        clearCollection('news'),
        clearCollection('members'),
        clearCollection('publications'),
        clearCollection('research_areas')
      ]);

      // 2. Batch add defaults
      // Note: WriteBatch has a limit of 500 ops. Our constants are small so it's fine.
      const batch = writeBatch(db);

      NEWS.forEach(({id, ...item}) => batch.set(doc(collection(db, 'news')), item));
      MEMBERS.forEach(({id, ...item}) => batch.set(doc(collection(db, 'members')), item));
      PUBLICATIONS.forEach(({id, ...item}) => batch.set(doc(collection(db, 'publications')), item));
      RESEARCH_AREAS.forEach(({id, ...item}) => batch.set(doc(collection(db, 'research_areas')), item));
      
      // Reset Home Image
      batch.set(doc(db, "settings", "general"), { homeImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1400&q=80' });

      await batch.commit();
      return true;
      
    } catch (error) {
      console.error("Error resetting data:", error instanceof Error ? error.message : String(error));
      return false;
    }
  };

  const syncDefaults = async (): Promise<boolean> => {
    try {
      const batch = writeBatch(db);
      
      // 1. Process Publications
      const pubSnapshot = await getDocs(collection(db, 'publications'));
      const existingPubs = pubSnapshot.docs.map(d => ({ docId: d.id, data: d.data() }));
      
      const oldDummyTitles = [
        "Psychological Impact of Social Disasters on Community Resilience",
        "Crisis Intervention Strategies for High-Risk Adolescents",
        "The Role of Social Support in Post-Traumatic Growth"
      ];

      // Remove any old dummy data if they still exist
      existingPubs.forEach(p => {
        if (oldDummyTitles.includes(p.data.title)) {
          batch.delete(doc(db, 'publications', p.docId));
        }
      });

      PUBLICATIONS.forEach((item) => {
        // Find if this specific publication already exists
        const existing = existingPubs.find(p => p.docId === item.id || p.data.title === item.title);
        if (!existing) {
          // ONLY add if it doesn't exist. NEVER update everything, as that rolls back user edits.
          const { id, ...dataToSave } = item;
          batch.set(doc(db, 'publications', id), dataToSave);
        } else {
          // One-time fix: If the existing document has the old incorrect KCI/Scholar link, update ONLY the DOI.
          // This ensures we fix the broken links from before, but NEVER roll back any manual user edits.
          const currentDoi = existing.data.doi || '';
          if (currentDoi.includes('kci.go.kr') || currentDoi.includes('scholar.google.co.kr')) {
            batch.update(doc(db, 'publications', existing.docId), { doi: item.doi });
          }
        }
      });
      
      // 2. Process Members
      const memberSnapshot = await getDocs(collection(db, 'members'));
      const existingMembers = memberSnapshot.docs.map(d => ({ docId: d.id, data: d.data() }));
      
      const oldDummyMemberNames = [
        "PhD Student 1", "PhD Student 2", "PhD Student 3", "PhD Student 4",
        "Master Student (5th Sem)", "Master Student (3rd Sem)", "Master Student (1st Sem)"
      ];
      
      // Remove dummy members
      existingMembers.forEach(m => {
        if (oldDummyMemberNames.includes(m.data.name)) {
          batch.delete(doc(db, 'members', m.docId));
        }
      });

      MEMBERS.forEach((item) => {
        // Find if this specific member already exists
        const existing = existingMembers.find(m => m.docId === item.id || m.data.name === item.name);
        if (!existing) {
          // ONLY add if it doesn't exist. NEVER update.
          const { id, ...dataToSave } = item;
          batch.set(doc(db, 'members', id), dataToSave);
        }
      });

      // 3. Sanitize homeImage in settings to remove any lingering ?grayscale
      const settingsSnap = await getDoc(doc(db, "settings", "general"));
      if (settingsSnap.exists()) {
        const currentImg = settingsSnap.data()?.homeImage;
        if (typeof currentImg === 'string' && currentImg.includes('?grayscale')) {
          batch.set(doc(db, "settings", "general"), { 
            homeImage: currentImg.replace('?grayscale', '') 
          }, { merge: true });
        }
      }

      // Commit the changes
      await batch.commit();
      return true;
    } catch (error) {
      console.error("Error merging data:", error instanceof Error ? error.message : String(error));
      return false;
    }
  };

  return (
    <LabContext.Provider value={{
      isAdmin, currentUser, login, logout, changePassword, resetData, syncDefaults,
      homeImage, updateHomeImage,
      news, addNews, updateNews, deleteNews,
      members, addMember, updateMember, deleteMember,
      publications, addPublication, updatePublication, deletePublication,
      researchAreas, addResearchArea, updateResearchArea, deleteResearchArea
    }}>
      {children}
    </LabContext.Provider>
  );
};

export const useLab = () => {
  const context = useContext(LabContext);
  if (!context) throw new Error('useLab must be used within a LabProvider');
  return context;
};