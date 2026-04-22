# 배포 가이드

## 1. 사전 준비

### Vercel CLI 설치

```bash
npm i -g vercel
```

### Vercel 프로젝트 연결

```bash
cd /path/to/harness
vercel link
```

프롬프트에 따라 기존 프로젝트를 선택하거나 새로 생성합니다.
연결 후 `.vercel/project.json`에서 `orgId`와 `projectId`를 확인할 수 있습니다.

## 2. GitHub Secrets 설정

GitHub 리포지토리 → Settings → Secrets and variables → Actions에서 다음 시크릿을 추가합니다:

| Secret | 설명 | 확인 방법 |
|--------|------|-----------|
| `VERCEL_TOKEN` | Vercel API 토큰 | [Vercel Dashboard](https://vercel.com/account/tokens) → Create Token |
| `VERCEL_ORG_ID` | Vercel Organization ID | `.vercel/project.json`의 `orgId` |
| `VERCEL_PROJECT_ID` | Vercel Project ID | `.vercel/project.json`의 `projectId` |

## 3. Vercel 환경변수 설정

Vercel Dashboard → 프로젝트 → Settings → Environment Variables에서 설정합니다:

| 변수 | 필수 | 설명 |
|------|------|------|
| `NEXTAUTH_SECRET` | Yes | `openssl rand -base64 32`로 생성 |
| `NEXTAUTH_URL` | Yes | 프로덕션 도메인 (예: `https://your-app.vercel.app`) |

## 4. 배포 방법

### 자동 배포 (CI/CD)

`main` 브랜치에 push하면 GitHub Actions가 자동으로 실행됩니다:

1. **Lint & Type Check** — TypeScript 타입 검사
2. **Build** — Next.js 빌드 확인
3. **Deploy** — Vercel 프로덕션 배포 + 헬스체크

### 수동 배포 (로컬)

```bash
./scripts/deploy.sh
```

스크립트가 순서대로 실행하는 작업:
1. 환경변수 검증
2. TypeScript 타입 체크
3. Prisma 클라이언트 생성
4. 빌드 테스트
5. Vercel 프로덕션 배포
6. 헬스체크

## 5. 트러블슈팅

### "Missing required secrets" 에러
GitHub Secrets에 `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`가 모두 설정되어 있는지 확인하세요.

### Prisma 관련 에러
SQLite DB 파일 경로가 올바른지 확인하세요. Vercel 환경에서는 빌드 시점에 `prisma generate`가 자동 실행됩니다.

### 헬스체크 실패
배포 직후 cold start로 인해 일시적으로 실패할 수 있습니다. Vercel Dashboard에서 배포 상태를 직접 확인하세요.
