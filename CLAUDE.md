# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev        # 개발 서버 (Turbopack, localhost:3000)
npm run build      # 프로덕션 빌드 (Turbopack)
npm run lint       # ESLint 실행
npm run start      # 프로덕션 서버 실행
```

테스트 명령어는 없음. shadcn 컴포넌트 추가:

```bash
npx shadcn add <component-name>
```

## 아키텍처

### 레이아웃 중첩 구조

`layout.tsx`의 Provider 중첩 순서가 중요합니다:

```
RootLayout
  └─ ThemeProvider (next-themes, attribute="class")
       └─ TooltipProvider (전역 Tooltip 컨텍스트)
            └─ PageWrapper
                 ├─ Header
                 ├─ <main> (children)
                 └─ Footer
```

새로운 전역 Provider는 이 순서에 맞게 삽입해야 합니다.

### 컴포넌트 계층

- `src/components/ui/` — shadcn/ui 프리미티브 (직접 수정 가능하나 `npx shadcn add`로 덮어씌워짐 주의)
- `src/components/layout/` — 페이지 골격: `Container`, `Section`, `Header`, `Footer`, `PageWrapper`
- `src/components/common/` — 공통 인터랙션 컴포넌트: `ThemeToggle`, `MobileMenu`

### 레이아웃 컴포넌트 패턴

`Container`는 `as` prop으로 렌더링 엘리먼트를 지정할 수 있습니다 (기본 `div`).

`Section`은 `contained` prop(기본 `true`)으로 `Container` 래핑 여부를 제어합니다:

```tsx
<Section contained={false}>  {/* full-width 섹션 */}
<Section>                    {/* Container로 감싼 섹션 */}
```

`MobileMenu`는 `NavLink` 인터페이스와 `NAV_LINKS` 배열을 `header.tsx`에서 import해서 사용합니다.

### Tailwind CSS v4 설정

`tailwind.config.js` 파일이 없습니다. 모든 테마 설정은 `src/app/globals.css`에서:

- `@theme inline { }` 블록 — CSS 변수를 Tailwind 토큰에 매핑
- `:root` / `.dark` — `oklch()` 색상 함수로 디자인 토큰 정의
- `@custom-variant dark (&:is(.dark *))` — 다크모드 variant 방식

색상 추가 시 `:root`와 `.dark` 양쪽에 CSS 변수를 추가한 뒤 `@theme inline`에서 매핑합니다.

### shadcn/ui 설정

`components.json`의 주요 설정:
- `style: "radix-nova"` — 기본 shadcn 스타일이 아닌 커스텀 스타일
- `radix-ui` 단일 패키지 사용 (`@radix-ui/react-*` 개별 패키지가 아님)
- import 방식: `import { Dialog } from "radix-ui"` (네임스페이스 분리 없음)

### SSR / Hydration 패턴

클라이언트 전용 값에 의존하는 컴포넌트는 `usehooks-ts`의 `useIsClient()`로 보호합니다:

```tsx
const isClient = useIsClient()
if (!isClient) return <Skeleton />  // 또는 비활성 상태 렌더
```

`react-responsive`의 `useMediaQuery`는 SSR에서 항상 `false`를 반환합니다. 데스크탑/모바일 분기 시 `useIsClient()`와 함께 사용하거나, CSS 미디어 쿼리(`md:hidden` 등)로 대체를 검토하세요.

### 다크모드

`next-themes` + `ThemeProvider`가 `<html class="dark">`를 제어합니다. `<html>`에 `suppressHydrationWarning`이 필요합니다. `ThemeToggle` 컴포넌트가 `useIsClient()`로 hydration mismatch를 방지합니다.

### `cn()` 유틸리티

`src/lib/utils.ts`의 `cn()`은 `clsx` + `tailwind-merge`의 조합입니다. 조건부 클래스 병합에 항상 사용합니다.
