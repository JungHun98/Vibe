---
name: design
description: "웹 UI 와이어프레임과 디자인 시스템 생성 스킬. ASCII 와이어프레임, Tailwind 기반 디자인 시스템, 컴포넌트 인벤토리를 생성한다. 풀스택 개발 파이프라인의 designer 에이전트가 사용."
---

# Design Skill — 와이어프레임 & 디자인 시스템

## 와이어프레임 작성

각 페이지를 ASCII 레이아웃으로 표현한다. 다음 정보를 포함한다:
- 페이지 URL 경로
- 주요 영역 (헤더, 사이드바, 콘텐츠, 푸터)
- 핵심 UI 요소와 레이블/아이콘
- 모바일 레이아웃이 데스크탑과 다를 경우 별도로 명시

```
[/dashboard]  Mobile: 사이드바 → 하단 탭바
┌─────────────────────────────┐
│ 🏠 MyApp     [알림] [프로필] │  ← 헤더 (sticky)
├──────────┬──────────────────┤
│ 📊 대시보드 │ 환영합니다, {name} │
│ 📁 프로젝트 │                  │
│ ⚙️ 설정   │  [+ 새 프로젝트]  │
│          │ ┌───────────────┐ │
│          │ │  프로젝트 카드  │ │
│          │ │  이름 / 상태   │ │
│          │ └───────────────┘ │
└──────────┴──────────────────┘
```

## 디자인 시스템 정의

Tailwind CSS 클래스 기반으로 정의한다. frontend-dev가 클래스를 그대로 사용할 수 있도록 구체적으로 작성한다:

```markdown
### 색상
- Primary: `bg-blue-600 hover:bg-blue-700`, `text-blue-600`
- Danger: `bg-red-500 hover:bg-red-600`
- Neutral: `bg-gray-100`, `text-gray-900` (본문), `text-gray-500` (보조)
- Border: `border-gray-200`

### 타이포그래피
- H1: `text-3xl font-bold tracking-tight`
- H2: `text-xl font-semibold`
- Body: `text-base text-gray-900`
- Caption: `text-sm text-gray-500`

### 버튼
- Primary: `bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors`
- Secondary: `border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors`
- Danger: `bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600`

### 간격
- 페이지 패딩: `p-6` (모바일: `p-4`)
- 섹션 간격: `space-y-8`
- 카드 내부: `p-6`
- 폼 필드 간: `space-y-4`

### 카드
- `bg-white rounded-xl border border-gray-200 shadow-sm p-6`
```

## 컴포넌트 인벤토리

각 컴포넌트를 다음 형식으로 정의한다:

```markdown
### Button
Props: `variant: 'primary' | 'secondary' | 'danger'`, `size: 'sm' | 'md' | 'lg'`, `disabled?: boolean`, `onClick?: () => void`, `children: ReactNode`
사용처: 폼 제출, 액션 버튼, 모달 확인/취소

### Card
Props: `title?: string`, `children: ReactNode`, `footer?: ReactNode`
사용처: 대시보드 위젯, 목록 아이템, 설정 섹션

### Badge
Props: `variant: 'success' | 'warning' | 'error' | 'neutral'`, `children: ReactNode`
사용처: 상태 표시, 태그
```

## 출력 파일 구조

반드시 3개 파일을 생성한다:
1. `_workspace/01_design/wireframes.md` — 페이지별 ASCII 와이어프레임 + 인터랙션 설명
2. `_workspace/01_design/design-system.md` — 색상/타이포/간격/컴포넌트 Tailwind 규칙
3. `_workspace/01_design/component-inventory.md` — 전체 컴포넌트 목록, props 정의, 사용 규칙
