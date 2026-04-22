#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
ENV_EXAMPLE="$PROJECT_ROOT/.env.example"

if [ ! -f "$ENV_EXAMPLE" ]; then
  echo "ERROR: .env.example not found at $ENV_EXAMPLE"
  exit 1
fi

REQUIRED_VARS=()
while IFS= read -r line; do
  # 주석, 빈 줄, 주석처리된 변수(# VAR=) 제외
  [[ -z "$line" || "$line" =~ ^#.*$ ]] && continue
  key="${line%%=*}"
  key="$(echo "$key" | xargs)"
  [ -n "$key" ] && REQUIRED_VARS+=("$key")
done < "$ENV_EXAMPLE"

MISSING=()
for var in "${REQUIRED_VARS[@]}"; do
  if [ -z "${!var:-}" ]; then
    MISSING+=("$var")
  fi
done

if [ ${#MISSING[@]} -gt 0 ]; then
  echo "ERROR: Missing required environment variables:"
  for var in "${MISSING[@]}"; do
    echo "  - $var"
  done
  echo ""
  echo "Set them in your environment or .env file."
  exit 1
fi

echo "All required environment variables are set."
