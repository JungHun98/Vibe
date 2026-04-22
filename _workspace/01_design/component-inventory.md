# Component Inventory

## 1. LoginForm

| 항목 | 내용 |
|------|------|
| **파일 경로** | `src/components/features/LoginForm.tsx` |
| **설명** | 이메일/비밀번호 입력과 소셜 로그인을 포함한 로그인 폼 |
| **사용처** | `/login` 페이지 |

### Props
| Prop | Type | Required | Default | 설명 |
|------|------|----------|---------|------|
| `onSubmit` | `(data: { email: string; password: string }) => void` | Yes | - | 폼 제출 핸들러 |
| `onSocialLogin` | `(provider: 'google' \| 'github') => void` | No | - | 소셜 로그인 클릭 핸들러 |
| `isLoading` | `boolean` | No | `false` | 로딩 상태 (버튼 비활성화) |
| `error` | `string \| null` | No | `null` | 서버 에러 메시지 표시 |

### 내부 상태
- `email: string` -- 이메일 입력값
- `password: string` -- 비밀번호 입력값

### 접근성
- 모든 input에 `<label>` 연결 (`htmlFor` / `id`)
- 에러 메시지에 `role="alert"`
- 버튼에 `type="submit"` / `type="button"` 구분
- 로딩 시 `aria-busy="true"`, `disabled`

---

## 2. InputField

| 항목 | 내용 |
|------|------|
| **파일 경로** | `src/components/ui/InputField.tsx` |
| **설명** | 라벨, 입력 필드, 에러 메시지를 포함한 재사용 입력 컴포넌트 |
| **사용처** | LoginForm 내 이메일/비밀번호 필드 |

### Props
| Prop | Type | Required | Default | 설명 |
|------|------|----------|---------|------|
| `id` | `string` | Yes | - | input id, label htmlFor 연결용 |
| `label` | `string` | Yes | - | 라벨 텍스트 |
| `type` | `'text' \| 'email' \| 'password'` | No | `'text'` | input type |
| `placeholder` | `string` | No | `''` | placeholder 텍스트 |
| `value` | `string` | Yes | - | 입력값 |
| `onChange` | `(value: string) => void` | Yes | - | 값 변경 핸들러 |
| `error` | `string \| null` | No | `null` | 에러 메시지 |
| `disabled` | `boolean` | No | `false` | 비활성화 여부 |

### Tailwind 클래스 매핑
- Label: `text-sm font-medium text-gray-700`
- Input: `w-full h-11 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500`
- Error: `text-sm text-red-600 mt-1`

---

## 3. Button

| 항목 | 내용 |
|------|------|
| **파일 경로** | `src/components/ui/Button.tsx` |
| **설명** | Primary / Social 변형을 지원하는 범용 버튼 |
| **사용처** | LoginForm 내 "Log in", "Continue with Google", "Continue with GitHub" |

### Props
| Prop | Type | Required | Default | 설명 |
|------|------|----------|---------|------|
| `variant` | `'primary' \| 'social'` | No | `'primary'` | 버튼 스타일 변형 |
| `type` | `'button' \| 'submit'` | No | `'button'` | HTML button type |
| `disabled` | `boolean` | No | `false` | 비활성화 여부 |
| `isLoading` | `boolean` | No | `false` | 로딩 스피너 표시 |
| `icon` | `React.ReactNode` | No | - | 좌측 아이콘 (소셜 로그인용) |
| `children` | `React.ReactNode` | Yes | - | 버튼 텍스트 |
| `onClick` | `() => void` | No | - | 클릭 핸들러 |

### Variant별 클래스
- **primary**: `bg-indigo-600 hover:bg-indigo-700 text-white font-semibold w-full h-11 rounded-lg`
- **social**: `bg-white hover:bg-gray-50 text-gray-700 font-medium w-full h-11 rounded-lg border border-gray-300 flex items-center justify-center gap-3`

---

## 4. Divider

| 항목 | 내용 |
|------|------|
| **파일 경로** | `src/components/ui/Divider.tsx` |
| **설명** | 텍스트 포함 수평 구분선 ("or") |
| **사용처** | LoginForm 내 이메일 로그인과 소셜 로그인 사이 |

### Props
| Prop | Type | Required | Default | 설명 |
|------|------|----------|---------|------|
| `text` | `string` | No | `'or'` | 구분선 중앙 텍스트 |

### 구조
```html
<div class="flex items-center gap-4">
  <div class="flex-1 border-t border-gray-200"></div>
  <span class="text-sm text-gray-500">{text}</span>
  <div class="flex-1 border-t border-gray-200"></div>
</div>
```

---

## 5. SocialIcon

| 항목 | 내용 |
|------|------|
| **파일 경로** | `src/components/ui/SocialIcon.tsx` |
| **설명** | Google/GitHub SVG 아이콘 컴포넌트 |
| **사용처** | Button의 icon prop으로 전달 |

### Props
| Prop | Type | Required | Default | 설명 |
|------|------|----------|---------|------|
| `provider` | `'google' \| 'github'` | Yes | - | 소셜 서비스 종류 |
| `size` | `number` | No | `20` | 아이콘 크기 (px) |

---

## 컴포넌트 계층 구조

```
/login (page.tsx)
  └── LoginForm
        ├── InputField (email)
        ├── InputField (password)
        ├── Link ("Forgot password?")
        ├── Button (variant="primary", "Log in")
        ├── Divider (text="or")
        ├── Button (variant="social", icon=<SocialIcon provider="google" />)
        ├── Button (variant="social", icon=<SocialIcon provider="github" />)
        └── Text + Link ("Don't have an account? Sign up")
```

## 파일 구조 요약

```
src/
  components/
    features/
      LoginForm.tsx        # 로그인 폼 (비즈니스 로직 포함)
    ui/
      Button.tsx           # 범용 버튼
      InputField.tsx       # 라벨 + 인풋 + 에러
      Divider.tsx          # 텍스트 구분선
      SocialIcon.tsx       # 소셜 서비스 아이콘
  app/
    login/
      page.tsx             # /login 라우트 페이지
```