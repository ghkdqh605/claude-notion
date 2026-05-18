# 📝 개인 개발 블로그 (Personal Dev Blog)

Notion을 CMS(Content Management System)로 활용한 개인 기술 블로그 웹 애플리케이션입니다.

## 🎯 프로젝트 소개

- **프로젝트 목적**: Notion에서 글을 작성하면 자동으로 웹 블로그에 반영되는 시스템
- **CMS 방식**: Notion Database를 통한 콘텐츠 관리
- **배포**: Vercel
- **상태**: MVP 개발 중 (예정: 2026년 6월)

## ✨ 주요 기능 (MVP)

- ✅ Notion 데이터베이스에서 블로그 글 목록 자동 조회
- ✅ 개별 글 상세 페이지 표시 (동적 라우팅)
- ✅ 카테고리별 필터링
- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 🔄 검색 기능 (예정)
- 🔄 다크모드 (예정)
- 🔄 공유 버튼 (예정)

## 🛠 기술 스택

### Frontend
- **Framework**: Next.js 15
- **Runtime**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Icons**: Lucide React

### CMS & API
- **CMS**: Notion (API)
- **API Client**: @notionhq/client

### Deployment
- **Hosting**: Vercel
- **VCS**: GitHub

## 🚀 빠른 시작

### 1. 저장소 복제
```bash
git clone https://github.com/yourusername/invoice-web.git
cd invoice-web
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경변수 설정
```bash
# .env.local 파일 생성
cat > .env.local << 'ENV'
NOTION_API_KEY=ntn_XXXXXXXXXXXXX
NOTION_DATABASE_ID=XXXXXXXXXXXXXXXXXXXXXXXX
ENV
```

### 4. 개발 서버 실행
```bash
npm run dev
```

http://localhost:3000 에서 접속

## 📝 사용 가능한 명령어

```bash
# 개발 서버 (Turbopack, 자동 핫 리로드)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# ESLint 실행
npm run lint

# shadcn 컴포넌트 추가
npx shadcn add <component-name>
```

## 📋 Notion 데이터베이스 설정

### 테이블: `BlogPosts`

필수 속성:

| Property | Type | 설명 |
|----------|------|------|
| Title | Title | 글 제목 |
| Slug | Text | URL slug (고유 값) |
| Category | Select | 카테고리 |
| Tags | Multi-select | 태그들 |
| Published | Date | 발행일 |
| Status | Select | "초안" / "발행됨" |
| Excerpt | Text | 미리보기 |
| ReadingTime | Number | 읽기 시간(분) |

## 🎨 개발 컨벤션

- **들여쓰기**: 2칸
- **네이밍**: camelCase (변수/함수), PascalCase (컴포넌트)
- **타입**: 100% TypeScript (any 타입 금지)
- **커밋 메시지**: 한국어 (예: [feat] Notion API 연동)

## 📖 상세 문서

- **[docs/PRD.md](./docs/PRD.md)**: 제품 요구사항 문서
- **[docs/PRD_PROMPT.md](./docs/PRD_PROMPT.md)**: 메타 프롬프트 문서
- **[CLAUDE.md](./CLAUDE.md)**: 프로젝트 개발 가이드

## 🌍 배포

### Vercel 배포

1. GitHub 저장소와 연결
2. Vercel Dashboard에서 환경변수 설정 (NOTION_API_KEY, NOTION_DATABASE_ID)
3. main 브랜치 push 시 자동 배포

## 📊 성능 목표

- 로드 시간: < 1초
- LCP: < 2.5초
- Lighthouse 점수: 90+

## 📄 라이선스

MIT License

---

**마지막 업데이트**: 2026-05-18  
**상태**: MVP 개발 중
