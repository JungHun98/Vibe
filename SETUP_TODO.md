# 배포 전 수동 설정 체크리스트

## 1. Vercel CLI 설치 및 프로젝트 연결
```bash
npm i -g vercel
vercel link
```
- 연결 후 `.vercel/project.json`에서 `orgId`, `projectId` 확인

## 2. Vercel 토큰 발급
- https://vercel.com/account/tokens → Create Token

## 3. GitHub Secrets 등록
리포지토리 → Settings → Secrets and variables → Actions:
- [ ] `VERCEL_TOKEN`
- [ ] `VERCEL_ORG_ID` (`.vercel/project.json`의 `orgId`)
- [ ] `VERCEL_PROJECT_ID` (`.vercel/project.json`의 `projectId`)

## 4. Vercel 환경변수 설정
Vercel Dashboard → 프로젝트 → Settings → Environment Variables:
- [ ] `NEXTAUTH_SECRET` — `openssl rand -base64 32`로 생성
- [ ] `NEXTAUTH_URL` — 프로덕션 도메인 (예: `https://your-app.vercel.app`)

## 5. 확인
모든 설정 완료 후 `main` 브랜치에 push하면 자동 배포가 실행됩니다.
수동 배포는 `./scripts/deploy.sh`로 가능합니다.
