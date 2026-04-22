#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

cd "$PROJECT_ROOT"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

step() { echo -e "\n${GREEN}[STEP]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
fail() { echo -e "${RED}[FAIL]${NC} $1"; exit 1; }

# ---- 1. Vercel CLI 확인 ----
step "Vercel CLI 확인"
if ! command -v vercel &> /dev/null; then
  fail "Vercel CLI가 설치되어 있지 않습니다. 'npm i -g vercel'로 설치하세요."
fi

# ---- 2. 환경변수 검증 ----
step "환경변수 검증"
if [ -f "$PROJECT_ROOT/.env" ]; then
  set -a
  source "$PROJECT_ROOT/.env"
  set +a
fi
bash "$SCRIPT_DIR/check-env.sh"

# ---- 3. TypeScript 타입 체크 ----
step "TypeScript 타입 체크"
npx tsc --noEmit || fail "TypeScript 타입 에러가 있습니다. 수정 후 다시 시도하세요."

# ---- 4. Prisma 클라이언트 생성 ----
step "Prisma 클라이언트 생성"
npx prisma generate || fail "Prisma generate 실패"

# ---- 5. 빌드 테스트 ----
step "빌드 테스트"
npm run build || fail "빌드에 실패했습니다."

# ---- 6. Vercel 프로덕션 배포 ----
step "Vercel 프로덕션 배포"
DEPLOY_URL=$(vercel deploy --prod 2>&1) || fail "Vercel 배포에 실패했습니다."
echo "배포 URL: $DEPLOY_URL"

# ---- 7. 헬스체크 ----
step "헬스체크 (배포 확인)"
sleep 5
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$DEPLOY_URL" 2>/dev/null || echo "000")
if [ "$HTTP_STATUS" -ge 200 ] && [ "$HTTP_STATUS" -lt 400 ]; then
  echo -e "${GREEN}배포 성공!${NC} (HTTP $HTTP_STATUS)"
  echo "URL: $DEPLOY_URL"
else
  warn "헬스체크 실패 (HTTP $HTTP_STATUS). 배포는 완료되었으나 사이트 확인이 필요합니다."
  echo "URL: $DEPLOY_URL"
fi
