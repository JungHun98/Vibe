# 프로젝트 요구사항

## 프로젝트 개요
- **이름**: Login Page
- **목적**: 소셜 로그인 버튼을 포함한 로그인 폼 UI 구현

## 기술 스택
- Framework: Next.js 14 App Router
- Language: TypeScript
- Styling: Tailwind CSS
- Package Manager: npm

## 페이지 목록
| 경로 | 설명 |
|------|------|
| `/login` | 로그인 폼 페이지 |

## 기능 요구사항

### LoginForm 컴포넌트 (`src/components/features/LoginForm.tsx`)
- 이메일 입력 필드
- 비밀번호 입력 필드
- 로그인 버튼 (primary)
- 소셜 로그인 구분선 ("or" 구분)
- Google 로그인 버튼 (UI만, OAuth 연동 없음)
- GitHub 로그인 버튼 (UI만, OAuth 연동 없음)

### 레이아웃
- 반응형 카드 레이아웃
- 화면 중앙 정렬
- 모바일/데스크탑 대응

## 비기능 요구사항
- TypeScript strict mode
- 접근성 (label, aria 속성)
- Tailwind CSS 유틸리티 클래스 사용

## 배포 목표
- Vercel (기본)
- 로컬 개발: `npm run dev` → `http://localhost:3000/login`
