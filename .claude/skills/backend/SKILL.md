---
name: backend
description: "Next.js API Routes + Prisma 기반 백엔드 API 구현 스킬. API 스펙 문서화(계약 우선), DB 스키마 설계, REST 엔드포인트 구현. backend-dev 에이전트가 사용."
---

# Backend Skill — API 서버 구현 가이드

## API 계약 우선 (Contract-First)

코드 구현 전에 반드시 `_workspace/02_api-contract/api-spec.md`를 먼저 작성한다. frontend-dev가 이 문서를 기반으로 타입을 정의하기 때문이다. 문서와 실제 코드가 어긋나면 경계면 버그가 발생한다.

```markdown
## GET /api/projects
응답 200:
{
  "projects": [
    {
      "id": "string",
      "name": "string",
      "status": "draft" | "published",
      "createdAt": "string (ISO 8601)"
    }
  ]
}
에러 401: { "error": "Unauthorized" }

## POST /api/projects
요청: { "name": "string" }
응답 201: { "project": Project }
에러 400: { "error": "Name is required" }
```

## 프로젝트 구조

```
prisma/
├── schema.prisma       ← DB 스키마
└── migrations/         ← 마이그레이션 파일
src/
├── app/api/            ← API Routes
│   └── projects/
│       └── route.ts    ← GET, POST 핸들러
└── lib/
    ├── db.ts           ← Prisma 클라이언트 싱글톤
    └── auth.ts         ← 인증 유틸리티
```

## Prisma 클라이언트 싱글톤

개발 환경에서 hot reload 시 클라이언트가 중복 생성되는 것을 방지한다:

```typescript
// lib/db.ts
import { PrismaClient } from '@prisma/client'

declare global { var prisma: PrismaClient | undefined }

export const db = globalThis.prisma ?? new PrismaClient()
if (process.env.NODE_ENV !== 'production') globalThis.prisma = db
```

## API Route 패턴

```typescript
// app/api/projects/route.ts
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const projects = await db.project.findMany({ orderBy: { createdAt: 'desc' } })
    // api-spec.md와 일치: { projects: [...] }
    return NextResponse.json({ projects })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}
```

## 응답 일관성 규칙

- 성공: api-spec.md에 정의된 shape 그대로 반환
- 에러: 반드시 `{ "error": "메시지" }` 형식 + 적절한 HTTP 상태 코드
- 응답 shape 변경 시: api-spec.md 먼저 업데이트 → frontend-dev에게 SendMessage → 코드 수정

## 스펙 변경 시 절차

1. `api-spec.md`를 업데이트한다
2. frontend-dev에게 SendMessage로 변경 내용을 전달한다 (변경된 필드명, 타입, 래핑 구조 포함)
3. 코드를 수정한다

이 순서를 지키지 않으면 frontend-dev가 잘못된 타입을 계속 사용하게 된다.
