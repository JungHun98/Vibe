---
name: fullstack-orchestrator
description: "풀스택 웹사이트/웹앱 개발 파이프라인을 와이어프레임부터 배포까지 조율하는 오케스트레이터. 새 웹사이트 개발, 풀스택 프로젝트 시작, 사이트 구축, 앱 만들기, Next.js 프로젝트 생성 요청 시 반드시 이 스킬을 사용. 후속 작업: 기능 추가, 페이지 추가, API 수정, 디자인 변경, QA 재실행, 재배포, 부분 재구현, 업데이트, 이전 결과 개선 요청 시에도 반드시 이 스킬을 사용."
---

# Fullstack Orchestrator

디자인 → 구현(프론트+백엔드+QA) → 배포 파이프라인을 에이전트 팀이 조율하여 완성한다.

## 실행 모드: 하이브리드

| Phase | 모드 | 이유 |
|-------|------|------|
| Phase 1 (디자인) | 서브 에이전트 | designer 단독 작업 |
| Phase 2 (구현+QA) | 에이전트 팀 | frontend ↔ backend API 계약 협의 + 증분 QA 필요 |
| Phase 3 (배포) | 서브 에이전트 | devops 단독 작업 |

## 에이전트 구성

| 에이전트 | 타입 | 역할 | 스킬 | 출력 |
|---------|------|------|------|------|
| designer | 커스텀 | 와이어프레임, 디자인 시스템 | design | `_workspace/01_design/` |
| frontend-dev | 커스텀 | Next.js 컴포넌트/페이지/훅 | frontend | `src/` |
| backend-dev | 커스텀 | API Routes, Prisma DB | backend | `src/app/api/`, `prisma/`, `_workspace/02_api-contract/` |
| qa-inspector | 커스텀 | 통합 정합성 증분 검증 | qa | `_workspace/03_qa/qa-report.md` |
| devops | 커스텀 | Dockerfile, CI/CD, 배포 | deploy | `_workspace/04_deploy/` |

---

## 워크플로우

### Phase 0: 컨텍스트 확인

1. `_workspace/` 디렉토리 존재 여부 확인
2. 실행 모드 결정:
   - **`_workspace/` 미존재** → 초기 실행. Phase 1로 진행
   - **`_workspace/` 존재 + 부분 수정 요청** (예: "API 수정만 해줘", "디자인만 바꿔줘") → 부분 재실행. 해당 Phase의 에이전트만 재호출, 기존 산출물 중 수정 대상만 덮어씀
   - **`_workspace/` 존재 + 새 프로젝트 요청** → 새 실행. 기존 `_workspace/`를 `_workspace_{YYYYMMDD_HHMMSS}/`로 이동 후 Phase 1 진행

### Phase 1: 요구사항 수집 및 디자인

**실행 모드:** 서브 에이전트

1. 사용자에게 다음 정보를 확인한다 (없으면 합리적 기본값 사용):
   - 프로젝트 이름 및 목적
   - 주요 기능/페이지 목록
   - 기술 스택 선택 (DB: Prisma/PostgreSQL 기본, 인증: NextAuth 기본)
   - 배포 목표 (Vercel 기본)

2. `_workspace/` 생성:
   - `_workspace/00_input/requirements.md` — 수집된 요구사항 정리

3. designer 에이전트 호출:
   ```
   Agent(
     subagent_type: "designer",
     model: "opus",
     prompt: "requirements.md를 읽고 design 스킬을 사용하여 와이어프레임, 디자인 시스템, 컴포넌트 인벤토리를 생성하라. 출력: _workspace/01_design/"
   )
   ```

4. designer 완료 후 `_workspace/01_design/` 산출물을 확인한다

### Phase 2: 구현 + 증분 QA

**실행 모드:** 에이전트 팀

1. 팀 생성:
   ```
   TeamCreate(
     team_name: "fullstack-build-team",
     members: [
       {
         name: "backend-dev",
         agent_type: "backend-dev",
         model: "opus",
         prompt: """
           당신은 backend-dev 에이전트다.
           1. _workspace/01_design/wireframes.md를 읽고 필요한 데이터 모델을 파악한다
           2. backend 스킬을 사용하여 _workspace/02_api-contract/api-spec.md를 먼저 작성한다
           3. frontend-dev에게 SendMessage로 api-spec.md 완성을 알린다
           4. Prisma 스키마와 Next.js API Routes를 구현한다
           5. 각 API 완성 시 qa-inspector에게 SendMessage로 검증 요청을 보낸다
           6. 모든 구현 완료 후 리더에게 알린다
         """
       },
       {
         name: "frontend-dev",
         agent_type: "frontend-dev",
         model: "opus",
         prompt: """
           당신은 frontend-dev 에이전트다.
           1. _workspace/01_design/의 와이어프레임과 디자인 시스템을 읽는다
           2. backend-dev의 api-spec.md 완성 알림을 기다린다 (_workspace/02_api-contract/api-spec.md)
           3. frontend 스킬을 사용하여 Next.js 14 App Router 기반 컴포넌트, 페이지, 훅을 구현한다
           4. 각 훅/페이지 완성 시 qa-inspector에게 SendMessage로 파일 경로 포함하여 검증 요청을 보낸다
           5. 모든 구현 완료 후 리더에게 알린다
         """
       },
       {
         name: "qa-inspector",
         agent_type: "qa-inspector",
         model: "opus",
         prompt: """
           당신은 qa-inspector 에이전트다.
           1. qa 스킬을 사용하여 frontend-dev와 backend-dev로부터 검증 요청을 받을 때마다 즉시 증분 검증을 수행한다
           2. 버그 발견 시 해당 에이전트(경계면 이슈면 양쪽 모두)에게 파일:라인과 수정 방법을 SendMessage로 전달한다
           3. 각 검증 결과를 _workspace/03_qa/qa-report.md에 누적 기록한다
           4. 전체 구현 완료 후 최종 통합 검증을 수행하고 리더에게 최종 리포트를 보낸다
         """
       }
     ]
   )
   ```

2. 작업 등록:
   ```
   TaskCreate(tasks: [
     { title: "API 계약 문서 작성", assignee: "backend-dev", description: "api-spec.md 작성 후 frontend-dev에게 알림" },
     { title: "DB 스키마 및 API 구현", assignee: "backend-dev", depends_on: ["API 계약 문서 작성"] },
     { title: "디자인 시스템 컴포넌트 구현", assignee: "frontend-dev" },
     { title: "페이지 및 훅 구현", assignee: "frontend-dev", depends_on: ["API 계약 문서 작성", "디자인 시스템 컴포넌트 구현"] },
     { title: "증분 QA 검증 (상시)", assignee: "qa-inspector" },
     { title: "최종 통합 QA", assignee: "qa-inspector", depends_on: ["DB 스키마 및 API 구현", "페이지 및 훅 구현"] }
   ])
   ```

3. 팀원들이 자체 조율하며 작업을 수행한다. 리더는 진행 상황을 모니터링한다:
   - TaskGet으로 진행률 확인
   - 팀원이 막혔을 때 SendMessage로 지시
   - qa-inspector의 버그 리포트를 검토하고 심각한 아키텍처 이슈 발생 시 개입

4. 모든 작업 완료 확인 후 팀 정리:
   ```
   TeamDelete("fullstack-build-team")
   ```

### Phase 3: 배포 설정

**실행 모드:** 서브 에이전트

QA 리포트에서 심각도 높음 버그가 없는지 확인한 후 진행한다. 있으면 사용자에게 알리고 진행 여부를 확인한다.

```
Agent(
  subagent_type: "devops",
  model: "opus",
  prompt: """
    1. _workspace/03_qa/qa-report.md를 읽고 심각도 높음 버그가 없는지 확인한다
    2. deploy 스킬을 사용하여 Dockerfile, docker-compose.yml, .github/workflows/deploy.yml, .env.example을 생성한다
    3. next.config.js에 output: 'standalone'을 추가한다
    4. npm run build를 실행하여 빌드 통과를 확인한다
    5. _workspace/04_deploy/deploy-checklist.md를 생성하고 각 항목의 완료 여부를 기록한다
  """
)
```

### Phase 4: 완료 및 보고

1. `_workspace/04_deploy/deploy-checklist.md` 확인
2. 사용자에게 결과 요약 보고:
   - 생성된 파일 목록 (주요 파일만)
   - QA 리포트 요약 (통과/실패 항목)
   - 배포 준비 상태
   - 다음 단계 (환경변수 설정, DB URL 입력 등 사용자가 직접 해야 하는 작업)
3. 사용자에게 피드백 요청: "수정이 필요한 부분이 있나요?"

---

## 데이터 흐름

```
[사용자 요구사항]
       ↓
[designer (서브)] → _workspace/01_design/
       ↓
[에이전트 팀]
  backend-dev ──────────────────→ _workspace/02_api-contract/api-spec.md
      │                                        │
      │ SendMessage (스펙 공유)                 ↓
      ↓                              frontend-dev
  API Routes/Prisma ←── 타입 확인 ─── 훅/컴포넌트/페이지
      │                                        │
      └──── SendMessage (검증 요청) ────────────┘
                        ↓
                  qa-inspector ─→ _workspace/03_qa/qa-report.md
       ↓
[devops (서브)] → Dockerfile, CI/CD, .env.example
       ↓
[사용자: 배포 체크리스트 확인]
```

---

## 에러 핸들링

| 상황 | 전략 |
|------|------|
| 팀원 1명 실패 | SendMessage로 상태 확인 → 재시작. 재실패 시 해당 작업 없이 진행하고 리포트에 명시 |
| qa-inspector가 심각도 높음 버그 발견 | 해당 에이전트에게 수정 요청 → 수정 완료 후 재검증 (최대 2회) |
| Phase 3 빌드 실패 | 에러 로그를 분석하여 설정 오류면 직접 수정. 코드 버그면 리더에게 에스컬레이션 |
| backend-dev ↔ frontend-dev 타입 충돌 | qa-inspector가 중재: 양쪽에게 동시 알림 후 api-spec.md 기준으로 조율 |

---

## 테스트 시나리오

### 정상 흐름
1. 사용자: "간단한 할 일 관리 앱 만들어줘"
2. Phase 0: `_workspace/` 없음 → 초기 실행
3. Phase 1: designer가 3개 페이지 와이어프레임 + 디자인 시스템 생성
4. Phase 2: 팀 구성 (backend-dev → api-spec.md → frontend-dev, qa-inspector 증분 검증)
5. Phase 3: devops가 Dockerfile + CI/CD 생성, `npm run build` 통과
6. 결과: 완성된 Next.js 프로젝트 + 배포 설정 + QA 리포트

### 에러 흐름
1. Phase 2에서 qa-inspector가 심각도 높음 버그 탐지 (API 타입 불일치)
2. frontend-dev와 backend-dev 양쪽에게 SendMessage로 수정 요청
3. backend-dev: api-spec.md 업데이트 + 코드 수정
4. frontend-dev: 훅 타입 수정
5. qa-inspector: 재검증 후 통과 확인
6. Phase 3 정상 진행

### 부분 재실행 흐름
1. 사용자: "API 응답에 `updatedAt` 필드 추가해줘"
2. Phase 0: `_workspace/` 존재 + 부분 수정 요청
3. backend-dev만 재호출: api-spec.md 업데이트 + route.ts 수정 + Prisma 스키마 수정
4. qa-inspector: 변경된 API-훅 경계면만 재검증
5. 기존 `_workspace/01_design/`, `_workspace/04_deploy/` 보존
