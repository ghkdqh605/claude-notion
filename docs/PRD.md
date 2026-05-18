# 📝 개인 개발 블로그 PRD (Product Requirements Document)

## 1. 프로젝트 개요

### 1.1 프로젝트명
**개인 개발 블로그** (Personal Dev Blog with Notion CMS)

### 1.2 프로젝트 목적
Notion을 CMS(Content Management System)로 활용하여 개인 기술 블로그를 운영하는 웹 애플리케이션. Notion에서 글을 작성하면 자동으로 블로그에 반영되는 완전한 CMS 통합 환경 제공.

### 1.3 핵심 가치 제안
- **낮은 운영 비용**: 별도의 관리 도구 없이 Notion 사용
- **편의성**: 마크다운 형식의 직관적인 글 작성 경험
- **자동화**: Notion 업데이트 → 블로그 자동 반영 (ISR)
- **확장성**: 기술 스택으로 향후 기능 추가 용이

### 1.4 대상 사용자
- **1차 사용자**: 블로그 작성자 (개발자 본인)
- **2차 사용자**: 블로그 방문자 (다른 개발자, 일반 사용자)

### 1.5 출시 예정일
MVP: 2026년 6월 30일

---

## 2. 목표 및 성공 기준

### 2.1 비즈니스 목표
| 목표 | 성공 지표 | 목표값 |
|-----|---------|-------|
| **블로그 운영 용이성** | 글 작성~배포까지 소요 시간 | < 5분 (Notion 작성 후 자동) |
| **방문자 만족도** | 페이지 로드 시간 | < 1초 (Core Web Vitals) |
| **콘텐츠 관리 효율** | 글 추가 시 필요한 코드 변경 | 0 (Notion에서만 관리) |
| **기술 블로그 신뢰성** | 가동률 | 99.9% |

### 2.2 기술적 목표
- ✅ Next.js 15 & React 19 기반 구현
- ✅ TypeScript 100% 타입 커버리지
- ✅ Notion API 안정적 연동
- ✅ Lighthouse 점수 90+
- ✅ 모바일 반응형 완벽 지원

### 2.3 성공 기준 (GO/NO-GO)
```
✅ GO 기준:
  - Notion 글 10개 이상 정상 표시
  - 모든 기능 모바일/데스크톱 정상 작동
  - 로드 시간 < 1.5초
  - 배포 후 48시간 무장애

❌ NO-GO 기준:
  - Notion 연동 실패율 > 1%
  - Core Web Vitals 불만족 (LCP > 2.5s 등)
  - 반응형 레이아웃 깨짐
```

---

## 3. 주요 기능 정의

### 3.1 기능 목록 (우선순위)

#### P0 (필수 - MVP 포함)
1. **Notion 데이터베이스 연동**
   - Notion API를 통한 글 목록 조회
   - 발행된 글만 필터링 (Status = "발행됨")
   - 캐싱 및 ISR(Incremental Static Regeneration) 지원

2. **블로그 홈 페이지**
   - 최신 글 10개 목록 표시
   - 글 카드: 제목, 카테고리, 발행일, 미리보기

3. **글 상세 페이지**
   - 제목, 카테고리, 태그, 발행일 표시
   - Notion 블록 콘텐츠 렌더링 (text, heading, image, code 등)
   - 동적 라우팅 (`/blog/[slug]`)

4. **카테고리별 필터링**
   - 카테고리 목록 페이지 (`/categories`)
   - 카테고리별 글 목록 (`/categories/[category]`)

5. **반응형 디자인**
   - 모바일 (320px), 태블릿 (768px), 데스크톱 (1024px) 지원
   - 터치 친화적 UI

#### P1 (고려사항)
6. **검색 기능**
   - 클라이언트 측 검색 (Algolia 불필요 - MVP)
   - 제목, 내용 기준 검색

7. **다크모드**
   - next-themes 기반 테마 전환
   - 자동 다크모드 감지

8. **소셜 공유**
   - Twitter, LinkedIn 공유 버튼
   - URL 복사

#### P2 (향후 고려)
9. **댓글 기능** (Giscus 등)
10. **구독 기능** (이메일 뉴스레터)
11. **분석** (Google Analytics)

### 3.2 기능 상세 스펙

#### 기능 1: Notion 데이터 동기화

**요구사항**
- 매 요청마다 최신 데이터 반영 (ISR: 1시간, 요청 시 재생성)
- Notion API 타임아웃 대응 (5초 이상 → 캐시된 데이터 반환)
- 에러 로깅 및 모니터링

**기술 스펙**
```
엔드포인트: /api/blog/posts (내부용)
응답 포맷:
{
  posts: [
    {
      id: string;
      slug: string;
      title: string;
      category: string;
      tags: string[];
      publishedDate: string; (ISO 8601)
      excerpt: string;
      content: RichText[]; (Notion 블록)
      notionPageUrl: string;
    }
  ],
  total: number;
  lastUpdated: string;
}

ISR 설정:
- revalidate: 3600 (1시간)
- on-demand revalidation 가능
```

**오류 처리**
```
- Notion 연결 실패: 캐시된 데이터 반환, 에러 배너 표시
- API 레이트 제한: 재시도 로직 (exponential backoff)
- 데이터 파싱 오류: 부분 렌더링 (일부 글만 표시)
```

#### 기능 2: 글 목록 페이지

**URL**: `/blog` 또는 `/`

**화면 요소**
- 검색바 (선택사항 - P1)
- 카테고리 필터 버튼
- 글 카드 그리드 (반응형)
  - 모바일: 1열
  - 태블릿: 2열
  - 데스크톱: 3열
- 페이지네이션 또는 무한 스크롤

**글 카드 구성**
```
┌─────────────────────────┐
│  [이미지 또는 주제색]    │
│─────────────────────────│
│ 📌 카테고리             │
│                         │
│ 글 제목 (한 줄)         │
│ 미리보기 텍스트...      │
│─────────────────────────│
│ 📅 2026-05-18          │
│ 📍 읽기 시간: 5분       │
└─────────────────────────┘
```

#### 기능 3: 글 상세 페이지

**URL**: `/blog/[slug]`

**화면 구성**
```
┌──────────────────────────────────────┐
│ ◀ 뒤로가기                            │
├──────────────────────────────────────┤
│ 📌 카테고리  🏷️ #tag1 #tag2          │
│                                      │
│ 글 제목                              │
│                                      │
│ 📅 2026-05-18  •  읽기 5분           │
├──────────────────────────────────────┤
│                                      │
│ 목차 (자동 생성)                     │
│ • 소제목 1                           │
│ • 소제목 2                           │
│   - 소제목 2-1                       │
│                                      │
├──────────────────────────────────────┤
│ [본문 콘텐츠]                        │
│ - 텍스트, 헤딩, 코드블록 등          │
│ - Notion 블록 렌더링                 │
│                                      │
├──────────────────────────────────────┤
│ 공유하기: [Twitter] [LinkedIn] [복사]│
├──────────────────────────────────────┤
│ ◀ 이전 글  │  다음 글 ▶              │
└──────────────────────────────────────┘
```

**필수 요소**
- Notion 블록 렌더링: text, heading, image, code_block, bulleted_list 등
- 코드 블록 syntax highlighting (React Syntax Highlighter)
- 이미지 최적화 (Next.js Image)
- 목차 자동 생성 (h2, h3 기준)

#### 기능 4: 카테고리 필터링

**URL**: `/categories` / `/categories/[category]`

**페이지 구성**
- 전체 카테고리 목록 with 글 개수
- 카테고리 클릭 시 해당 글 목록 표시
- 정렬: 최신순 (기본), 제목순

---

## 4. 기술 스택

### 4.1 프론트엔드

| 계층 | 기술 | 버전 | 역할 |
|-----|------|------|------|
| **Framework** | Next.js | 15.x | SSR/SSG, 라우팅, API 라우트 |
| **Runtime** | React | 19.x | UI 렌더링 |
| **Language** | TypeScript | 5.x+ | 타입 안전성 |
| **Styling** | Tailwind CSS | v4 | 유틸리티 기반 스타일링 |
| **UI Components** | shadcn/ui | latest | 프리빌드 컴포넌트 |
| **Icons** | Lucide React | latest | SVG 아이콘 |

### 4.2 CMS & API

| 용도 | 기술 | 역할 |
|-----|------|------|
| **CMS** | Notion | 글 콘텐츠 관리 |
| **API Client** | @notionhq/client | Notion API 연동 |

### 4.3 개발 도구

| 도구 | 목적 |
|------|------|
| **ESLint** | 코드 품질 |
| **Prettier** | 코드 포맷팅 |
| **TypeScript** | 정적 타입 검사 |

### 4.4 배포

| 서비스 | 용도 |
|--------|------|
| **Vercel** | 호스팅, 자동 배포 (GitHub 연동) |
| **GitHub** | 소스 관리 |

### 4.5 추가 라이브러리

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "typescript": "^5.0.0",
    "@notionhq/client": "^2.2.0",
    "react-syntax-highlighter": "^15.5.0",
    "next-themes": "^0.2.1",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "date-fns": "^3.0.0",
    "lucide-react": "^0.263.0"
  }
}
```

---

## 5. 데이터 모델

### 5.1 Notion 데이터베이스 스키마

#### 테이블명: `BlogPosts`

| Property | 타입 | 필수 | 설명 | 예시 |
|----------|------|------|------|------|
| **Title** | Title | ✓ | 글 제목 | "Next.js 15로 블로그 만들기" |
| **Slug** | Text | ✓ | URL slug (고유) | "nextjs-15-blog-tutorial" |
| **Category** | Select | ✓ | 카테고리 | "Next.js", "React", "TypeScript" |
| **Tags** | Multi-select | ✗ | 태그들 | ["SSR", "CMS", "Notion API"] |
| **Published** | Date | ✓ | 발행일 | 2026-05-18 |
| **Status** | Select | ✓ | 상태 | "초안" / "발행됨" / "보관" |
| **Excerpt** | Text | ✗ | 미리보기 텍스트 | "Notion을 CMS로 활용한 블로그..." |
| **ReadingTime** | Number | ✗ | 예상 읽기 시간(분) | 5 |
| **Featured** | Checkbox | ✗ | 홈 화면 추천 | true |

**Select 옵션**
- Category: "Next.js", "React", "TypeScript", "Web", "DevOps", "기타"
- Status: "초안", "발행됨", "보관"

### 5.2 애플리케이션 타입 정의

```typescript
// types/blog.ts

export interface BlogPost {
  id: string;                      // Notion page ID
  slug: string;                    // URL slug
  title: string;
  excerpt?: string;
  category: string;
  tags: string[];
  publishedDate: string;           // ISO 8601
  status: "draft" | "published" | "archived";
  readingTime?: number;            // 분 단위
  featured?: boolean;
  content: RichTextBlock[];        // Notion 블록 배열
  notionPageUrl: string;
  lastEditedTime: string;
}

export interface RichTextBlock {
  type: "text" | "heading_1" | "heading_2" | "heading_3" | 
        "image" | "code" | "quote" | "bulleted_list_item" | 
        "numbered_list_item";
  content: string;
  metadata?: {
    language?: string;             // code 블록의 언어
    imageUrl?: string;
    alt?: string;
  };
}

export interface BlogCategory {
  name: string;
  count: number;                   // 글 개수
  slug: string;
}
```

### 5.3 데이터 흐름도

```
┌─────────────────────────┐
│   Notion Database       │
│  (BlogPosts table)      │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  Notion API Client      │
│ (@notionhq/client)      │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  services/blogService   │
│ (데이터 변환 & 캐싱)    │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  Next.js ISR / API Route│
│  (app/api/blog/*)       │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  Components / Pages     │
│  (UI 렌더링)            │
└─────────────────────────┘
```

---

## 6. 화면 설계 및 와이어프레임

### 6.1 홈 페이지 (`/` 또는 `/blog`)

**데스크톱 레이아웃**
```
┌──────────────────────────────────────────────────────┐
│ 🏠 MyBlog          [🌙 다크모드] [☰ 메뉴]           │
├──────────────────────────────────────────────────────┤
│                                                      │
│  최근 기술 블로그                                    │
│  [검색] [All] [Next.js] [React] [TypeScript]...    │
│                                                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│ ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│ │📌Next.js │  │📌React   │  │📌TypeSc..│           │
│ │           │  │          │  │          │           │
│ │제목 Title│  │제목 Title│  │제목 Title│           │
│ │미리보기..│  │미리보기..│  │미리보기..│           │
│ │📅 5분    │  │📅 7분    │  │📅 3분    │           │
│ └──────────┘  └──────────┘  └──────────┘           │
│                                                      │
│ ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│ │...        │  │...        │  │...        │           │
│ └──────────┘  └──────────┘  └──────────┘           │
│                                                      │
│ [더보기]                               [1] [2] [3]  │
├──────────────────────────────────────────────────────┤
│ © 2026 MyBlog. All rights reserved.                  │
└──────────────────────────────────────────────────────┘
```

**모바일 레이아웃**
```
┌────────────────────────┐
│ ☰  MyBlog         🌙   │
├────────────────────────┤
│                        │
│ 최근 기술 블로그       │
│                        │
│ [All] [Next.js] [...]  │
│ [React] [TypeScript]   │
│                        │
├────────────────────────┤
│                        │
│ ┌──────────────────┐   │
│ │📌Next.js         │   │
│ │                  │   │
│ │제목 Title...     │   │
│ │미리보기...       │   │
│ │📅 5분            │   │
│ └──────────────────┘   │
│                        │
│ ┌──────────────────┐   │
│ │📌React           │   │
│ │...               │   │
│ └──────────────────┘   │
│                        │
│ [더보기]               │
│                        │
└────────────────────────┘
```

### 6.2 글 상세 페이지 (`/blog/[slug]`)

**레이아웃**
```
┌──────────────────────────────────────────────────────┐
│ ◀ 블로그  [🌙] [☰]                                   │
├──────────────────────────────────────────────────────┤
│                                                      │
│ 📌 Next.js  🏷️ #SSR #CMS #Tutorial                │
│                                                      │
│ Next.js 15로 완벽한 개인 블로그 만들기              │
│ Notion을 CMS로 활용한 확장 가능한 구조              │
│                                                      │
│ 작성자 | 📅 2026-05-18 | 읽기 5분                   │
│                                                      │
├──────────────────────────────────────────────────────┤
│ 목차                   │ 본문                         │
│ 1. 소개               │                             │
│ 2. 기술 스택          │ ## 1. 소개                   │
│    2.1 Frontend       │                             │
│    2.2 CMS            │ 이 글에서는...               │
│ 3. 구현               │                             │
│ 4. 결론               │ ### 2. 기술 스택             │
│                       │                             │
│                       │ - Next.js 15                │
│                       │ - React 19                  │
│                       │ - Notion API                │
│                       │                             │
│                       │ ```typescript               │
│                       │ const api = ...             │
│                       │ ```                         │
│                       │                             │
├──────────────────────────────────────────────────────┤
│ 공유하기: [𝕏] [LinkedIn] [복사]                    │
├──────────────────────────────────────────────────────┤
│ ◀ 이전 글      │    다음 글 ▶                        │
│ 이전 글 제목    │    다음 글 제목                     │
└──────────────────────────────────────────────────────┘
```

### 6.3 카테고리 페이지 (`/categories`)

```
┌──────────────────────────────────────────────────────┐
│ ◀ 블로그  [🌙] [☰]                                   │
├──────────────────────────────────────────────────────┤
│                                                      │
│ 📚 모든 카테고리                                     │
│                                                      │
│ ┌────────────────┐  ┌────────────────┐             │
│ │ Next.js        │  │ React          │             │
│ │ 15개 글        │  │ 22개 글        │             │
│ └────────────────┘  └────────────────┘             │
│                                                      │
│ ┌────────────────┐  ┌────────────────┐             │
│ │ TypeScript     │  │ Web            │             │
│ │ 18개 글        │  │ 12개 글        │             │
│ └────────────────┘  └────────────────┘             │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## 7. API 및 데이터 스펙

### 7.1 내부 API 라우트

#### GET `/api/blog/posts`
**설명**: 모든 발행된 글 목록 조회

**Query Parameters**
```
category?: string      // 카테고리 필터
limit?: number         // 기본값 20
offset?: number        // 페이지네이션
```

**응답 (200 OK)**
```json
{
  "posts": [
    {
      "id": "notion-page-id",
      "slug": "nextjs-15-blog",
      "title": "Next.js 15로 블로그 만들기",
      "excerpt": "Notion을 CMS로 활용한...",
      "category": "Next.js",
      "tags": ["SSR", "CMS", "Tutorial"],
      "publishedDate": "2026-05-18T00:00:00Z",
      "readingTime": 5,
      "featured": true,
      "notionPageUrl": "https://notion.so/..."
    }
  ],
  "total": 42,
  "hasMore": true,
  "lastUpdated": "2026-05-18T10:30:00Z"
}
```

**에러 응답**
```json
{
  "error": "Notion API connection failed",
  "status": 503,
  "retryAfter": 60
}
```

#### GET `/api/blog/posts/[slug]`
**설명**: 특정 글의 상세 정보 및 콘텐츠 조회

**응답 (200 OK)**
```json
{
  "post": {
    "id": "...",
    "slug": "nextjs-15-blog",
    "title": "Next.js 15로 블로그 만들기",
    "category": "Next.js",
    "tags": ["SSR", "CMS"],
    "publishedDate": "2026-05-18T00:00:00Z",
    "readingTime": 5,
    "content": [
      {
        "type": "heading_2",
        "content": "소개"
      },
      {
        "type": "text",
        "content": "이 글에서는..."
      },
      {
        "type": "code",
        "content": "const api = ...",
        "metadata": {
          "language": "typescript"
        }
      }
    ]
  },
  "navigation": {
    "previous": {
      "slug": "react-hooks-guide",
      "title": "React Hooks 완벽 가이드"
    },
    "next": {
      "slug": "typescript-advanced",
      "title": "TypeScript 심화"
    }
  }
}
```

#### GET `/api/blog/categories`
**설명**: 모든 카테고리 및 글 개수 조회

**응답 (200 OK)**
```json
{
  "categories": [
    { "name": "Next.js", "count": 15, "slug": "nextjs" },
    { "name": "React", "count": 22, "slug": "react" },
    { "name": "TypeScript", "count": 18, "slug": "typescript" }
  ],
  "total": 3
}
```

### 7.2 Notion API 호출 예시

**필요한 권한**
- Database query: ✓
- Page read: ✓
- Block read: ✓

**샘플 쿼리**
```typescript
// lib/notion.ts

import { Client } from "@notionhq/client";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

export async function queryBlogPosts() {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: {
      property: "Status",
      select: {
        equals: "발행됨",
      },
    },
    sorts: [
      {
        property: "Published",
        direction: "descending",
      },
    ],
  });

  return response.results;
}

export async function getPageContent(pageId: string) {
  const blocks = await notion.blocks.children.list({
    block_id: pageId,
  });

  return blocks.results;
}
```

---

## 8. 구현 계획

### 8.1 5주 개발 로드맵

#### Week 1: 환경 설정 및 데이터 연동
- [ ] Day 1: Notion 데이터베이스 생성 및 샘플 글 10개 작성
- [ ] Day 2: Notion API 키 설정 및 라이브러리 설치
- [ ] Day 3: Notion 래퍼 함수 구현 (`lib/notion.ts`)
- [ ] Day 4: 타입 정의 및 데이터 변환 로직
- [ ] Day 5: API 라우트 구현 (`/api/blog/*`)

**산출물**
- `.env.local` 설정
- `lib/notion.ts` (Notion API 클라이언트)
- `lib/types/blog.ts` (TypeScript 타입)
- `/api/blog/posts` (GET)
- `/api/blog/categories` (GET)

#### Week 2: 홈 페이지 및 글 목록
- [ ] Day 1: 레이아웃 컴포넌트 (Header, Footer, Container)
- [ ] Day 2: 글 카드 컴포넌트 및 그리드
- [ ] Day 3: 홈 페이지 구현 (`/app/page.tsx`)
- [ ] Day 4: 카테고리 필터 기능
- [ ] Day 5: 스켈레톤 로딩 & 반응형 테스트

**산출물**
- `components/layout/*`
- `components/blog/PostCard.tsx`
- `components/blog/PostGrid.tsx`
- `app/page.tsx` (홈)
- `app/blog/page.tsx` (블로그 목록)

#### Week 3: 글 상세 페이지
- [ ] Day 1: 동적 라우트 구현 (`/blog/[slug]`)
- [ ] Day 2: Notion 블록 렌더러 (RichTextRenderer)
- [ ] Day 3: 코드 블록 syntax highlighting
- [ ] Day 4: 목차 자동 생성
- [ ] Day 5: 이전/다음 글 네비게이션

**산출물**
- `app/blog/[slug]/page.tsx`
- `components/blog/RichTextRenderer.tsx`
- `components/blog/CodeBlock.tsx`
- `components/blog/TableOfContents.tsx`

#### Week 4: 카테고리 및 추가 기능
- [ ] Day 1: 카테고리 페이지 (`/categories`)
- [ ] Day 2: 카테고리별 글 필터링
- [ ] Day 3: 검색 기능 (클라이언트 측)
- [ ] Day 4: 공유 버튼 (Twitter, LinkedIn)
- [ ] Day 5: 다크모드 구현

**산출물**
- `app/categories/page.tsx`
- `app/categories/[category]/page.tsx`
- `components/blog/SearchBox.tsx`
- `components/blog/ShareButtons.tsx`

#### Week 5: 최적화 및 배포
- [ ] Day 1: ISR 설정 (revalidate 시간 조정)
- [ ] Day 2: 이미지 최적화 (Next.js Image)
- [ ] Day 3: SEO 최적화 (메타 태그, sitemap)
- [ ] Day 4: 성능 측정 (Lighthouse, Core Web Vitals)
- [ ] Day 5: Vercel 배포 및 GitHub Actions 설정

**산출물**
- ISR/ISG 최적화
- SEO 헤더 메타 컴포넌트
- `public/sitemap.xml`
- Vercel 배포
- GitHub 자동 배포 설정

### 8.2 개발 환경 구성

**로컬 개발 환경**
```bash
# 설치
git clone <repo>
cd blog
npm install

# 환경변수 설정 (.env.local)
NOTION_API_KEY=ntn_xxxxx
NOTION_DATABASE_ID=xxxxxx
NOTION_SECRET=xxxxx

# 개발 서버 실행
npm run dev
# localhost:3000에서 접속

# 빌드 테스트
npm run build
npm run start

# 린트 검사
npm run lint
```

**배포 환경 (Vercel)**
```
연결: GitHub 저장소
배포 트리거: main 브랜치 push
환경변수: Vercel 프로젝트 설정에서 주입
```

---

## 9. 위험 요소 및 완화 방안

### 9.1 주요 위험 요소

| 위험 요소 | 확률 | 영향 | 심각도 | 완화 방안 |
|----------|------|------|--------|---------|
| **Notion API 레이트 제한** | 중 | 사이트 느림/오류 | 높음 | 캐싱 구현 (ISR), 재시도 로직 |
| **Notion 스키마 변경** | 낮음 | 데이터 파싱 오류 | 높음 | 타입 검증, 마이그레이션 스크립트 |
| **네트워크 지연** | 중 | 초기 로드 시간 증가 | 중간 | 점진적 로딩, 스켈레톤 UI |
| **이미지 로드 실패** | 낮음 | 페이지 렌더링 오류 | 낮음 | 폴백 이미지, 에러 바운더리 |
| **모바일 반응형 문제** | 중 | UX 저하 | 중간 | 철저한 디바이스 테스트 |

### 9.2 성능 위험

| 문제 | 해결책 |
|------|--------|
| 글이 많을 때 초기 로드 느림 | 페이지네이션 / 가상 스크롤 |
| 대용량 이미지 | Next.js Image + WebP 포맷 |
| JavaScript 번들 크기 | 코드 스플리팅, dynamic import |

### 9.3 보안 위험

| 위험 | 완화책 |
|-----|--------|
| **API 키 노출** | 환경변수 사용, .env 파일 .gitignore 추가 |
| **Notion 데이터 변조** | 읽기 전용 권한만 부여 |
| **XSS 공격** (사용자 입력) | Notion 데이터는 신뢰할 수 있는 소스, sanitize 라이브러리 사용 |

---

## 10. 성공 지표 (KPI)

### 10.1 기술적 KPI

```
✅ 페이지 로드 시간
   - 목표: < 1초
   - 측정: Vercel Analytics, Lighthouse

✅ Core Web Vitals
   - LCP: < 2.5초
   - FID: < 100ms
   - CLS: < 0.1

✅ SEO 점수
   - Google PageSpeed: 90+
   - Lighthouse SEO: 100

✅ 가용성
   - 99.9% uptime (월 기준)
```

### 10.2 기능 KPI

```
✅ Notion API 연동 성공률
   - 목표: 99% 이상

✅ 글 렌더링 성공률
   - 모든 Notion 블록 타입 지원: 95%+

✅ 모바일 호환성
   - iOS Safari, Chrome: 완벽 렌더링
   - Android Chrome: 완벽 렌더링
```

---

## 11. 개발 컨벤션 및 규칙

### 11.1 코드 스타일 (CLAUDE.md 준수)

```typescript
// ✅ 들여쓰기: 2칸
function example() {
  const data = [];
  return data;
}

// ✅ 네이밍: camelCase (함수, 변수), PascalCase (컴포넌트)
const blogPosts: BlogPost[] = [];

export function PostCard({ post }: Props) {
  return <div>{post.title}</div>;
}

// ✅ TypeScript: any 금지
type Post = {
  id: string;
  title: string;
};

// ❌ 피할 것
const post: any = {};
```

### 11.2 파일 구조 규칙

```
src/
├─ app/               # Next.js App Router
│  ├─ layout.tsx      # 루트 레이아웃
│  ├─ page.tsx        # 홈 페이지
│  ├─ globals.css     # 전역 스타일 (Tailwind)
│  ├─ blog/
│  │  ├─ page.tsx     # 글 목록
│  │  └─ [slug]/
│  │     └─ page.tsx  # 글 상세
│  ├─ categories/
│  │  ├─ page.tsx     # 카테고리 목록
│  │  └─ [category]/
│  │     └─ page.tsx  # 카테고리별 글
│  └─ api/
│     └─ blog/
│        └─ [...].ts  # API 라우트
│
├─ components/        # React 컴포넌트
│  ├─ ui/             # shadcn/ui 컴포넌트
│  ├─ layout/         # 레이아웃 컴포넌트
│  └─ blog/           # 블로그 관련 컴포넌트
│
├─ lib/               # 유틸리티 & 로직
│  ├─ notion.ts       # Notion API 클라이언트
│  ├─ utils.ts        # 헬퍼 함수 (cn 등)
│  └─ format.ts       # 날짜/숫자 포맷팅
│
├─ hooks/             # Custom React hooks
│  ├─ useBlogPosts.ts
│  └─ useCategories.ts
│
├─ types/             # TypeScript 타입
│  ├─ blog.ts
│  └─ notion.ts
│
└─ services/          # 비즈니스 로직
   └─ blogService.ts
```

### 11.3 커밋 메시지 규칙 (한국어)

```
형식: [카테고리] 설명

예시:
[feat] Notion API 클라이언트 구현
[fix] 글 목록 페이지 렌더링 오류 수정
[docs] README 업데이트
[style] 코드 포맷팅
[refactor] 컴포넌트 구조 개선
```

---

## 12. 추가 리소스

### 12.1 참고 문서
- [Next.js 공식 문서](https://nextjs.org/docs)
- [Notion API 레퍼런스](https://developers.notion.com/reference)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui 컴포넌트](https://ui.shadcn.com)

### 12.2 유사 프로젝트 참고
- [Notion to Web](https://notion-web.vercel.app)
- [Blog with Notion](https://github.com/theodorusclarence/blog)

### 12.3 추가 학습 자료
- Notion API 튜토리얼
- Next.js ISR 최적화 가이드
- Tailwind CSS 심화 과정

---

## 13. 부록

### 13.1 Notion 데이터베이스 생성 가이드

1. **Notion 접속** → 새 페이지 생성
2. **데이터베이스 추가** → "Database" 선택 → "Table" 선택
3. **테이블명**: `BlogPosts`
4. **속성 추가** (위 섹션 5.1 참고)
5. **공개 공유** (읽기 전용) - API 연동 필요 시
6. **API 키 생성**: [Notion Integrations](https://www.notion.so/my-integrations)

### 13.2 환경변수 설정

```bash
# .env.local (git에 커밋하지 않음!)

# Notion API 설정
NOTION_API_KEY="ntn_XXXXXXXXXXXXX"
NOTION_DATABASE_ID="XXXXXXXXXXXXXXXXXXXXXXXX"

# 선택사항
NEXT_PUBLIC_SITE_URL="https://myblog.com"
NEXT_PUBLIC_ANALYTICS_ID="G-XXXXXXXXXX"
```

### 13.3 Vercel 배포 환경변수

Vercel 프로젝트 설정 → Settings → Environment Variables에서:
```
Key: NOTION_API_KEY
Value: ntn_XXXXX
Environments: All
```

### 13.4 GitHub Actions 자동 배포

```.github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        run: |
          npm install
          npm run build
      - name: Vercel Deploy
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 최종 체크리스트

### MVP 검수 기준

- [ ] Notion API 연동 성공 (최소 10개 글 표시)
- [ ] 홈 페이지 반응형 정상 작동
- [ ] 글 상세 페이지 동적 라우팅 정상
- [ ] 카테고리 필터링 기능 작동
- [ ] 다크모드 정상 전환
- [ ] 모바일/태블릿/데스크톱 모두 정상
- [ ] Lighthouse 점수 90+ 달성
- [ ] Vercel 배포 성공
- [ ] 문서화 완료 (README, API 스펙)

### 배포 후 확인사항

- [ ] 프로덕션 환경 성능 검증
- [ ] Notion 연동 안정성 모니터링 (첫 48시간)
- [ ] 에러 로깅 시스템 확인
- [ ] SEO 메타 태그 검증
- [ ] 모바일 반응형 재확인

---

**문서 정보**
- 버전: 1.0
- 작성일: 2026-05-18
- 상태: MVP 기획 완료
- 다음 단계: 주차별 상세 스펙 작성

