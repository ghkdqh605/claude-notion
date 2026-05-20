# 노션 기반 견적서 관리 시스템

노션을 데이터베이스로 활용하여 견적서를 관리하고, 클라이언트가 웹에서 조회 및 PDF 다운로드할 수 있는 시스템입니다.

## 🎯 프로젝트 개요

**목적**: 프리랜서 및 소규모 기업이 노션에서 작성한 견적서를 고유 URL로 클라이언트에게 공유하고, 클라이언트가 웹에서 조회 및 PDF로 다운로드

**사용자**:
- **발행자**: 견적서를 작성하고 관리하는 프리랜서/소규모 기업
- **수신자**: 이메일/메신저로 받은 링크로 견적서를 조회하는 클라이언트

**배포**: Vercel  
**상태**: MVP 개발 중 (예정: 2026년 6월)

## ⚡ MVP 핵심 기능

| 기능 | 설명 |
|------|------|
| **Notion 데이터베이스 연동** | Notion API를 통해 견적서 정보 자동 조회 |
| **견적서 조회** | 고유 URL(`/invoice/[notionPageId]`)로 특정 견적서 웹 뷰 |
| **PDF 다운로드** | 견적서를 PDF 파일로 생성 및 다운로드 |
| **반응형 디자인** | 모바일, 태블릿, 데스크톱 모두 정상 작동 |
| **에러 처리** | 존재하지 않는 견적서 접근 시 404 페이지 표시 |

## 📱 페이지 구조

```
견적서 시스템 (공개 접근)
├── / (홈) — 시스템 안내
├── /invoice/[notionPageId] — 견적서 조회 페이지
└── 404 — 에러 페이지
```

## 🛠 기술 스택

### 프론트엔드
- **Framework**: Next.js 15.5.3 (App Router)
- **Runtime**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Icons**: Lucide React

### CMS & API
- **CMS**: Notion (데이터베이스)
- **API Client**: @notionhq/client

### PDF 생성
- **라이브러리**: @react-pdf/renderer (또는 Puppeteer)

### 배포
- **호스팅**: Vercel
- **VCS**: GitHub

## 🚀 빠른 시작

### 1. 저장소 복제
```bash
git clone <repository-url>
cd claude-notion
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경변수 설정

`.env.local` 파일 생성 (`.env.local.example` 참고):
```bash
cp .env.local.example .env.local
```

그 후 아래 값들을 입력:
```env
NOTION_API_KEY=secret_xxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxx
```

**Notion 설정 방법:**
1. [Notion Developers](https://www.notion.so/my-integrations)에서 Integration 생성
2. Integration을 견적서 데이터베이스에 연결
3. 데이터베이스 ID를 URL에서 복사
4. 발급받은 API 키를 환경변수에 입력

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

# shadcn/ui 컴포넌트 추가
npx shadcn add <component-name>
```

## 🗄️ Notion 데이터베이스 구조

### 견적서 테이블 (Invoices)

| 필드 | 타입 | 설명 |
|------|------|------|
| Title | Title | 견적서 번호 |
| client_name | Text | 클라이언트명 |
| issue_date | Date | 발행일 |
| valid_until | Date | 유효기간 |
| total_amount | Number | 총 금액 |
| status | Select | 상태 (대기/승인/거절) |
| items | Relation | 견적 항목 |

### 항목 테이블 (Items)

| 필드 | 타입 | 설명 |
|------|------|------|
| Title | Title | 항목명 |
| quantity | Number | 수량 |
| unit_price | Number | 단가 |
| amount | Formula | 금액 (수량 × 단가) |
| invoice_id | Relation | 연결된 견적서 |

## 🎨 개발 컨벤션

- **들여쓰기**: 2칸
- **네이밍**: camelCase (변수/함수), PascalCase (컴포넌트)
- **타입**: 100% TypeScript (any 타입 금지)
- **커밋 메시지**: 한국어 ([feat] Notion API 연동 등)

## 📖 상세 문서

- **[docs/PRD.md](./docs/PRD.md)** — 제품 요구사항 문서 (상세 스펙)
- **[CLAUDE.md](./CLAUDE.md)** — 개발 가이드 및 아키텍처

## 🌍 배포

### Vercel 배포

1. GitHub 저장소 생성 및 푸시
2. [Vercel](https://vercel.com)에서 새 프로젝트 생성
3. GitHub 저장소 연결
4. 환경변수 설정:
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
5. main 브랜치 push 시 자동 배포

## 📊 성능 목표 (MVP)

- 페이지 로드 시간: < 1초
- Core Web Vitals 만족
- Lighthouse 점수: 90+
- 모바일/태블릿/데스크톱 완벽 지원

## 🔄 향후 개선 방향 (MVP 이후)

- 관리자 대시보드 (발행한 견적서 목록)
- 견적서 상태 관리 (승인/거절/대기)
- 이메일 자동 발송
- 다국어 지원
- 견적서 만료 알림

## 📄 라이선스

MIT License

---

**마지막 업데이트**: 2026-05-20  
**상태**: MVP 초기화 완료
