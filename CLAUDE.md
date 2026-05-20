# CLAUDE.md

**노션 기반 견적서 관리 시스템**: 노션을 데이터베이스로 활용하여 견적서를 관리하고, 클라이언트가 웹에서 조회 및 PDF 다운로드할 수 있는 시스템입니다.

📋 상세 프로젝트 요구사항은 @/docs/PRD.md 참조

---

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

현재 MVP는 단순 구조이며, 향후 확장 시 다음 순서를 고려합니다:

```
RootLayout
  └─ [향후] ThemeProvider (next-themes, attribute="class")
       └─ [향후] TooltipProvider (전역 Tooltip 컨텍스트)
            └─ [향후] PageWrapper
                 ├─ Header
                 ├─ <main> (children)
                 └─ Footer
```

참고: 현재 MVP(견적서 조회)는 복잡한 레이아웃이 필요 없으므로, 필요시 확장 단계에서 추가합니다.

### 컴포넌트 계층

- `src/components/ui/` — shadcn/ui 프리미티브 (직접 수정 가능하나 `npx shadcn add`로 덮어씌워짐 주의)
  - 현재: `Button`
- `src/components/layout/` — 페이지 골격 (향후 추가: `Container`, `Section`, `Header`, `Footer`)
- `src/components/common/` — 공통 컴포넌트 (향후 추가)

### 레이아웃 컴포넌트 패턴

`Container`는 `as` prop으로 렌더링 엘리먼트를 지정할 수 있습니다 (기본 `div`).

`Section`은 `contained` prop(기본 `true`)으로 `Container` 래핑 여부를 제어합니다:

```tsx
<Section contained={false}>  {/* full-width 섹션 */}
<Section>                    {/* Container로 감싼 섹션 */}
```

참고: MVP는 네비게이션이 없으므로 MobileMenu가 불필요합니다. 향후 Header 추가 시 구현합니다.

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

### SSR / Hydration 패턴 (향후 참고)

클라이언트 전용 값에 의존하는 컴포넌트는 `usehooks-ts`의 `useIsClient()`로 보호합니다:

```tsx
const isClient = useIsClient()
if (!isClient) return <Skeleton />  // 또는 비활성 상태 렌더
```

현재 MVP는 복잡한 클라이언트 상호작용이 없으므로, 필요시 추후 적용합니다.

### 다크모드 (MVP 이후)

다크모드는 현재 MVP 범위 밖입니다. 필요시 `next-themes` + `ThemeProvider`로 구현합니다.

### `cn()` 유틸리티

`src/lib/utils.ts`의 `cn()`은 `clsx` + `tailwind-merge`의 조합입니다. 조건부 클래스 병합에 항상 사용합니다.
