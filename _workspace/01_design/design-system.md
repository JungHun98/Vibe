# Design System (Tailwind CSS)

## 1. Color Palette

### Primary
| 용도 | Tailwind 클래스 | Hex |
|------|----------------|-----|
| Primary | `bg-indigo-600` | #4F46E5 |
| Primary Hover | `hover:bg-indigo-700` | #4338CA |
| Primary Text on Dark | `text-white` | #FFFFFF |
| Primary Light (focus ring) | `ring-indigo-500` | #6366F1 |
| Link | `text-indigo-600` | #4F46E5 |
| Link Hover | `hover:text-indigo-800` | #3730A3 |

### Neutral
| 용도 | Tailwind 클래스 | Hex |
|------|----------------|-----|
| Page Background | `bg-gray-50` | #F9FAFB |
| Card Background | `bg-white` | #FFFFFF |
| Border | `border-gray-300` | #D1D5DB |
| Label Text | `text-gray-700` | #374151 |
| Placeholder | `placeholder-gray-400` | #9CA3AF |
| Subtle Text | `text-gray-500` | #6B7280 |
| Divider Line | `border-gray-200` | #E5E7EB |

### Feedback
| 용도 | Tailwind 클래스 |
|------|----------------|
| Error Border | `border-red-500` |
| Error Text | `text-red-600` |
| Focus Ring | `focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2` |

---

## 2. Typography

| 요소 | Tailwind 클래스 | 설명 |
|------|----------------|------|
| Page Title / Logo | `text-2xl font-bold text-gray-900` | 로그인 페이지 제목 |
| Form Label | `text-sm font-medium text-gray-700` | 입력 필드 라벨 |
| Input Text | `text-base text-gray-900` | 입력된 텍스트 |
| Button Text (Primary) | `text-base font-semibold text-white` | 메인 CTA |
| Button Text (Social) | `text-sm font-medium text-gray-700` | 소셜 로그인 |
| Helper / Link | `text-sm text-indigo-600` | 보조 링크 |
| Divider Text | `text-sm text-gray-500` | "or" 구분 텍스트 |
| Caption | `text-sm text-gray-500` | 하단 안내 텍스트 |

### Font Family
- `font-sans` (Tailwind 기본: Inter, system-ui 등 시스템 폰트 스택)

---

## 3. Spacing Scale

| 토큰 | Tailwind 클래스 | px | 사용처 |
|------|----------------|-----|--------|
| xs | `gap-1` / `space-y-1` | 4px | 라벨-인풋 간격 |
| sm | `gap-2` / `space-y-2` | 8px | 인풋 필드 사이 |
| md | `gap-3` / `space-y-3` | 12px | 소셜 버튼 사이 |
| lg | `gap-4` / `space-y-4` | 16px | 폼 섹션 간격 |
| xl | `gap-6` / `space-y-6` | 24px | 주요 영역 구분 |
| 2xl | `gap-8` / `mb-8` | 32px | 로고-폼 간격 |

### Card Padding
| Breakpoint | 클래스 |
|------------|--------|
| Mobile | `p-6` (24px) |
| Desktop (sm+) | `sm:p-8` (32px) |

---

## 4. Border & Shadow

| 요소 | Tailwind 클래스 |
|------|----------------|
| Card | `rounded-2xl shadow-lg border border-gray-200` |
| Input | `rounded-lg border border-gray-300` |
| Button (Primary) | `rounded-lg` |
| Button (Social) | `rounded-lg border border-gray-300` |

---

## 5. Button Variants

### Primary Button
```
bg-indigo-600 hover:bg-indigo-700 text-white font-semibold
w-full h-11 rounded-lg
transition-colors duration-150
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
disabled:opacity-50 disabled:cursor-not-allowed
```

### Social Button (Outline)
```
bg-white hover:bg-gray-50 text-gray-700 font-medium
w-full h-11 rounded-lg border border-gray-300
transition-colors duration-150
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
flex items-center justify-center gap-3
```

---

## 6. Input Field Style

```
w-full h-11 px-3 rounded-lg
border border-gray-300
text-base text-gray-900 placeholder-gray-400
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
disabled:bg-gray-100 disabled:cursor-not-allowed
```

### Error State
```
border-red-500 focus:ring-red-500 focus:border-red-500
```
에러 메시지: `text-sm text-red-600 mt-1`

---

## 7. Responsive Breakpoints

| Breakpoint | Tailwind Prefix | 적용 |
|------------|----------------|------|
| Mobile (default) | 없음 | 기본 스타일 (mobile-first) |
| Small (640px+) | `sm:` | 카드 max-w-md, 패딩 증가 |
| Medium (768px+) | `md:` | 필요시 확장용 |
