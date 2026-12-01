# HBC Lab 홈페이지

충북대학교 심리학과 위기행동연구실(HBC Lab) 홈페이지입니다. React + Vite + Firebase(Firestore, Auth, Hosting)로 만들었습니다.

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다. 별도 API 키나 `.env` 파일은 필요 없습니다.

## 배포 (Firebase Hosting)

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로 빌드해서 배포합니다. 배포 대상은 Firebase Hosting과 Firestore 보안 규칙(`firestore.rules`)입니다.

- 사이트 주소: https://hbc-lab.web.app (예전 주소 gen-lang-client-0926456275.web.app은 여기로 자동 이동)
- 저장소 Settings → Secrets and variables → Actions에 `FIREBASE_SERVICE_ACCOUNT`(서비스 계정 JSON 키)가 있어야 합니다.
- Actions 탭의 "Deploy to Firebase" → Run workflow로 수동 배포도 할 수 있습니다.

로컬에서 직접 배포하려면 다음 명령을 실행합니다.

```bash
npm run build
firebase deploy --only hosting,firestore:rules --project gen-lang-client-0926456275
```

자세한 내용은 [FIREBASE_DEPLOYMENT.md](FIREBASE_DEPLOYMENT.md), 교수님용 콘텐츠 관리 방법은 [HOMEPAGE_MANUAL.md](HOMEPAGE_MANUAL.md)를 참고하세요.
