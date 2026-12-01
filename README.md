# HBC Lab 홈페이지

충북대학교 심리학과 위기행동연구실(HBC Lab) 홈페이지입니다. React + Vite + Firebase(Firestore, Auth, Hosting)로 만들었습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다. 별도 API 키나 `.env` 파일은 필요 없습니다.

## 배포 (Firebase Hosting)

```bash
npm run build
firebase deploy --project gen-lang-client-0926456275
```

자세한 내용은 [FIREBASE_DEPLOYMENT.md](FIREBASE_DEPLOYMENT.md), 교수님용 콘텐츠 관리 방법은 [HOMEPAGE_MANUAL.md](HOMEPAGE_MANUAL.md)를 참고하세요.
