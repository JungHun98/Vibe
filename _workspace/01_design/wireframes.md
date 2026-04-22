# Wireframes

## 가정 사항
- 로고는 텍스트 기반("Login Page")으로 대체한다. 별도 이미지 로고 요구사항이 없으므로.
- "비밀번호 찾기" 링크와 "회원가입" 링크는 일반적인 로그인 UX 패턴에 따라 포함한다.
- 소셜 로그인 버튼에는 각 서비스 아이콘(SVG)이 좌측에 배치된다고 가정한다.

---

## /login 페이지

### 모바일 (< 640px, 전체 너비 패딩 px-4)

```
+----------------------------------+
|                                  |
|          [ Login Page ]          |  <-- 텍스트 로고, text-2xl font-bold
|                                  |
|  +----------------------------+  |
|  |                            |  |
|  |   Email                    |  |  <-- label, text-sm text-gray-700
|  |   [________________________]  |  <-- input, w-full h-11 rounded-lg
|  |                            |  |
|  |   Password                 |  |  <-- label
|  |   [________________________]  |  <-- input, type=password
|  |                            |  |
|  |   [ Forgot password? ]     |  |  <-- 링크, text-sm text-right
|  |                            |  |
|  |   [=== Log in ============]  |  <-- primary 버튼, w-full h-11
|  |                            |  |
|  |   ────── or ──────         |  |  <-- 구분선 + 텍스트
|  |                            |  |
|  |   [ G  Continue with Google ]  |  <-- 소셜 버튼, outline
|  |   [ GH Continue with GitHub ]  |  <-- 소셜 버튼, outline
|  |                            |  |
|  |   Don't have an account?   |  |
|  |   [ Sign up ]              |  |  <-- 링크, text-indigo-600
|  |                            |  |
|  +----------------------------+  |  <-- 카드: bg-white rounded-2xl shadow-lg p-6
|                                  |
+----------------------------------+  <-- 배경: bg-gray-50 min-h-screen
```

### 데스크탑 (>= 640px, 카드 max-w-md 중앙 정렬)

```
+--------------------------------------------------------------+
|                                                              |
|                                                              |
|              +------------------------------+                |
|              |                              |                |
|              |        [ Login Page ]        |                |
|              |                              |                |
|              |   Email                      |                |
|              |   [__________________________]|                |
|              |                              |                |
|              |   Password                   |                |
|              |   [__________________________]|                |
|              |                              |                |
|              |          Forgot password?    |                |
|              |                              |                |
|              |   [======= Log in =========] |                |
|              |                              |                |
|              |   ───────── or ─────────     |                |
|              |                              |                |
|              |   [ G  Continue with Google ] |                |
|              |   [ GH Continue with GitHub ] |                |
|              |                              |                |
|              |   Don't have an account?     |                |
|              |   Sign up                    |                |
|              |                              |                |
|              +------------------------------+                |
|                                                              |
+--------------------------------------------------------------+
```

### 레이아웃 규칙

| Breakpoint | 카드 너비 | 패딩 | 정렬 |
|------------|----------|------|------|
| < 640px (sm 미만) | w-full, mx-4 | p-6 | 수직 중앙 (flex items-center justify-center min-h-screen) |
| >= 640px (sm 이상) | max-w-md | p-8 | 수직 중앙 동일 |

### 요소별 상세

| 요소 | 텍스트 | 크기/높이 | 비고 |
|------|--------|----------|------|
| 로고 텍스트 | "Login Page" | text-2xl, font-bold | 중앙 정렬, mb-8 |
| Email label | "Email" | text-sm | font-medium, text-gray-700 |
| Email input | placeholder: "you@example.com" | h-11, rounded-lg | border border-gray-300, focus:ring-indigo-500 |
| Password label | "Password" | text-sm | font-medium, text-gray-700 |
| Password input | placeholder: "********" | h-11, rounded-lg | type=password |
| Forgot link | "Forgot password?" | text-sm | text-indigo-600, 우측 정렬 |
| Login 버튼 | "Log in" | h-11, w-full | bg-indigo-600 text-white rounded-lg font-semibold |
| 구분선 | "or" | text-sm | 좌우 border-t 라인 + 가운데 텍스트 |
| Google 버튼 | "Continue with Google" | h-11, w-full | border border-gray-300, bg-white |
| GitHub 버튼 | "Continue with GitHub" | h-11, w-full | border border-gray-300, bg-white |
| Sign up 안내 | "Don't have an account? Sign up" | text-sm | 중앙 정렬, "Sign up" 부분 text-indigo-600 |
