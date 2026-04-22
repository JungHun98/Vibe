# Deploy Checklist - Harness

## Pre-Deploy

- [x] `next.config.js`에 `output: 'standalone'` 설정 완료
- [x] `npm run build` 통과 확인
- [x] `.env.example` 작성 완료 (실제 시크릿 미포함)
- [x] `.gitignore` 설정 완료 (node_modules, .next, .env 제외)
- [x] `Dockerfile` 작성 완료 (standalone 빌드 기반 멀티스테이지)
- [x] `docker-compose.yml` 작성 완료 (로컬 Docker 실행용)
- [x] `.github/workflows/deploy.yml` CI/CD 파이프라인 구성 완료

## Vercel 배포 (권장)

### 초기 설정
1. Vercel CLI 설치: `npm i -g vercel`
2. 프로젝트 연결: `vercel link`
3. 환경변수 설정: Vercel Dashboard > Settings > Environment Variables
4. 프로덕션 배포: `vercel --prod`

### GitHub 연동 (자동 배포)
1. GitHub Repository Secrets에 `VERCEL_TOKEN` 추가
2. `main` 브랜치에 push 시 자동 배포 실행
3. PR 생성 시 lint + build 자동 검증

### 필수 환경변수 (Vercel Dashboard에서 설정)
- `NEXT_PUBLIC_APP_URL` -- 프로덕션 도메인 URL

## Docker 배포 (대안)

### 로컬 테스트
```bash
# .env 파일 생성
cp .env.example .env
# 값 채우기 후 실행
docker compose up --build
# http://localhost:3000 접속 확인
```

### 프로덕션 Docker 배포
```bash
docker build -t harness:latest .
docker run -p 3000:3000 --env-file .env harness:latest
```

## Post-Deploy 확인

- [ ] 프로덕션 URL 접속 확인
- [ ] 로그인 페이지 정상 렌더링 확인
- [ ] 브라우저 콘솔에 에러 없음 확인
- [ ] HTTPS 인증서 유효 확인 (Vercel 자동 처리)

## 환경 분리

| 환경 | 브랜치 | 배포 방식 |
|------|--------|-----------|
| Production | main | `vercel --prod` (자동) |
| Preview | PR 브랜치 | Vercel 자동 미리보기 |
| Development | local | `npm run dev` |
