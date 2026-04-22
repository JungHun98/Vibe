---
name: deploy
description: "풀스택 웹앱 배포 스킬. Dockerfile, Docker Compose, GitHub Actions CI/CD, 환경변수 관리, 배포 체크리스트 생성. devops 에이전트가 사용."
---

# Deploy Skill — 배포 파이프라인

## 배포 대상 기본값

명시적 배포 환경이 없으면 **Vercel** (Next.js 프론트+API) 기본 설정으로 구성하고 사용자에게 안내한다. Docker가 필요하면 아래 Dockerfile을 사용한다.

## Dockerfile (Next.js standalone)

`next.config.js`에 `output: 'standalone'` 설정이 필요하다:

```dockerfile
FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package*.json ./
RUN npm ci --only=production

FROM base AS builder
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

## GitHub Actions CI/CD

```yaml
# .github/workflows/deploy.yml
name: CI/CD
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run build
      - run: npm test --if-present

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      # Vercel 배포 예시:
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 환경변수 관리

`.env.example`에 모든 필수 환경변수를 나열한다 (실제 값 절대 포함 금지):

```
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Auth
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32

# App
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

`NEXT_PUBLIC_` 접두사가 있는 변수는 클라이언트에 노출된다. 비밀 키는 절대 `NEXT_PUBLIC_`으로 시작하지 않는다.

## 배포 체크리스트

`_workspace/04_deploy/deploy-checklist.md`에 실행 결과와 함께 작성:

```markdown
## 배포 체크리스트 — YYYY-MM-DD

### 빌드 검증
- [ ] `npm run build` 통과 (에러/경고 없음)
- [ ] TypeScript 오류 없음

### 환경 설정
- [ ] `.env.example` 최신화 완료
- [ ] 프로덕션 환경변수 모두 설정됨
- [ ] `NEXTAUTH_URL`이 실제 프로덕션 URL로 설정됨
- [ ] `NEXTAUTH_SECRET` 강력한 랜덤 값 사용

### DB
- [ ] `prisma migrate deploy` 실행 계획 수립
- [ ] 마이그레이션 롤백 전략 확인

### QA
- [ ] qa-report.md 심각도 높음 버그 없음
- [ ] 헬스체크 엔드포인트 `/api/health` 존재

### 배포 후
- [ ] 주요 기능 smoke test 완료
- [ ] 에러 모니터링 설정 (Sentry 등)
```
