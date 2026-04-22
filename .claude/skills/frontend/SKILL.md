---
name: frontend
description: "Next.js 14 App Router + React + TypeScript + Tailwind CSS 프론트엔드 구현 스킬. 컴포넌트, 페이지, 커스텀 훅 작성 방법과 경계면 버그 방지 원칙을 포함한다. frontend-dev 에이전트가 사용."
---

# Frontend Skill — Next.js 14 구현 가이드

## 프로젝트 구조

```
src/
├── app/                      ← App Router 페이지
│   ├── layout.tsx            ← 루트 레이아웃
│   ├── page.tsx              ← 홈 (/)
│   └── (dashboard)/          ← route group (URL에서 제거됨)
│       └── projects/
│           └── page.tsx      ← URL: /projects
├── components/
│   ├── ui/                   ← Button, Card, Badge 등 디자인 시스템 컴포넌트
│   └── features/             ← 도메인별 복합 컴포넌트
├── hooks/                    ← 커스텀 훅 (use*.ts)
├── types/                    ← TypeScript 타입 정의
└── lib/
    └── api.ts                ← fetch 래퍼 유틸리티
```

## API 훅 타입 안전성

커스텀 훅의 제네릭 타입과 실제 API 응답 shape이 일치하지 않으면 TypeScript 빌드는 통과하지만 런타임에서 크래시가 발생한다. 이것이 가장 흔한 경계면 버그다.

```typescript
// api-spec.md 기준 응답: { "projects": Project[] }

// ❌ 잘못된 타입 — 빌드 통과, 런타임 크래시
const data = await fetchJson<Project[]>('/api/projects')
data.filter(...)  // TypeError: data.filter is not a function

// ✅ 올바른 타입
const { projects } = await fetchJson<{ projects: Project[] }>('/api/projects')
projects.filter(...)  // 정상 동작
```

api-spec.md를 읽고 응답 shape을 확인한 후 타입을 정의한다.

## 라우팅 경로 검증

링크를 추가할 때마다 실제 page 파일이 존재하는지 확인한다:

```
파일: src/app/(dashboard)/projects/page.tsx
URL:  /projects  ← route group (dashboard)는 URL에서 제거됨

올바른 링크: href="/projects"
잘못된 링크: href="/dashboard/projects"  ← 404
```

동적 세그먼트 예시:
```
파일: src/app/(dashboard)/projects/[id]/page.tsx
URL:  /projects/123

올바른 링크: href={`/projects/${project.id}`}
```

## fetch 래퍼 유틸리티

```typescript
// lib/api.ts
export async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(error.error ?? 'Request failed')
  }
  return res.json()
}
```

## 컴포넌트 완성 체크리스트

각 컴포넌트/페이지/훅 완성 후 확인:
- [ ] TypeScript strict 오류 없음
- [ ] href/router.push 경로가 실제 page 파일과 일치
- [ ] fetchJson<T>의 T가 api-spec.md 응답과 일치
- [ ] qa-inspector에게 SendMessage로 검증 요청 발송 (파일 경로 포함)
