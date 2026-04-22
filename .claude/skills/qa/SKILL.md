---
name: qa
description: "웹 애플리케이션 통합 정합성 검증 스킬. API↔훅 타입 교차 검증, 라우팅 경로 매핑, 상태 전이 완전성 추적. TypeScript 빌드 통과와 무관하게 경계면 버그를 탐지한다. qa-inspector 에이전트가 사용."
---

# QA Skill — 통합 정합성 검증

## 핵심 원칙: 빌드 통과 ≠ 정상 동작

`fetchJson<Project[]>`는 API가 `{ projects: [] }`를 반환해도 빌드가 통과된다. 이 스킬은 빌드가 잡지 못하는 경계면 버그를 탐지한다.

## 검증 절차

### 1. API ↔ 훅 타입 교차 검증

각 API route에 대해:
1. `route.ts`의 `NextResponse.json()`에 전달하는 객체 shape을 추출한다
2. 대응 훅의 `fetchJson<T>` 타입 파라미터 T를 확인한다
3. shape과 T가 일치하는지 비교한다 (래핑 여부, camelCase/snake_case 포함)

흔한 버그 패턴:
```
API:  NextResponse.json({ projects: [...] })   ← { projects: T[] } 래핑
훅:   fetchJson<Project[]>('/api/projects')     ← 배열 직접 기대 → 크래시
```

### 2. 라우팅 경로 정합성

1. `src/app/` 하위 모든 `page.tsx` 경로에서 URL 패턴을 추출한다
   - `(group)` → URL에서 제거
   - `[param]` → 동적 세그먼트
2. 코드에서 `href=`, `router.push(`, `redirect(`, `Link href=` 값을 모두 수집한다
3. 각 링크가 실제 page 파일과 매칭되는지 확인한다

### 3. 상태 전이 완전성

상태 머신이 있는 경우:
1. `STATE_TRANSITIONS` 맵에서 허용된 전이 목록을 추출한다
2. 코드에서 `.update({ status: "..." })` 패턴을 모두 검색한다
3. 맵에 정의된 전이 중 코드에서 실행되지 않는 것(죽은 전이)을 식별한다

### 4. API ↔ 훅 1:1 매핑

1. `src/app/api/` 하위 route.ts의 HTTP 메서드별 엔드포인트 목록을 추출한다
2. `src/hooks/` 하위 use*.ts의 fetch 호출 URL 목록을 추출한다
3. API 엔드포인트 중 훅에서 호출하지 않는 것을 찾는다 ("사용 안 됨" 또는 "누락" 판단)

## QA 리포트 형식

`_workspace/03_qa/qa-report.md`에 작성:

```markdown
## QA 리포트 — YYYY-MM-DD HH:MM

### 심각도 높음 (런타임 크래시 가능)
- **[src/hooks/useProjects.ts:12]** `fetchJson<Project[]>` 타입 불일치.
  API 응답은 `{ projects: Project[] }`이므로 `fetchJson<{ projects: Project[] }>`로 수정 필요

### 심각도 중간 (기능 오작동)
- **[src/components/Nav.tsx:8]** `href="/dashboard/projects"` → 실제 경로는 `/projects`

### 통과
- 상태 전이: ✅ 모든 전이가 코드에서 실행됨
- API 매핑: ✅ 모든 엔드포인트에 대응 훅 존재

### 미검증
- 외부 OAuth 연동: mock 구현 상태, 실 연동 후 재검증 필요
```

## 증분 QA (Incremental QA)

전체 완성 후 한 번에 검증하지 않는다. 각 API/컴포넌트가 완성되는 즉시 해당 경계면을 검증한다. 버그는 누적될수록 수정 비용이 기하급수적으로 늘어나기 때문이다.

SearchMessage로 검증 요청을 받으면 해당 파일의 경계면만 즉시 검증하고 결과를 발송 에이전트에게 전달한다.
