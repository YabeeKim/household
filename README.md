# 가계부 (Household Ledger)

가계부 웹 애플리케이션 - 지출/수입 관리 및 통계 기능 제공

## 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | React 19 + Vite 7 + TypeScript + Tailwind CSS 4 |
| Backend | NestJS 11 + TypeORM |
| Database | PostgreSQL 16 |
| UI Components | Radix UI + shadcn/ui |
| Charts | Recharts |
| Container | Docker + docker-compose |

## 주요 기능

- **지출 관리**: 카테고리별 지출 등록/수정/삭제
- **수입 관리**: 카테고리별 수입 등록/수정/삭제
- **통계**: 기간별 수입/지출 요약, 카테고리별 차트
- **인증**: 로그인 기능

## 프로젝트 구조

```
householdledger/
├── frontend/           # React 프론트엔드
│   ├── src/
│   │   ├── pages/      # 페이지 컴포넌트
│   │   ├── components/ # UI 컴포넌트
│   │   ├── services/   # API 클라이언트
│   │   ├── contexts/   # React Context
│   │   ├── hooks/      # Custom Hooks
│   │   └── types/      # TypeScript 타입
│   └── Dockerfile
├── backend/            # NestJS 백엔드
│   ├── src/
│   │   └── modules/    # 기능별 모듈
│   │       ├── auth/
│   │       ├── category/
│   │       ├── expense/
│   │       ├── income/
│   │       └── statistics/
│   └── Dockerfile
├── database/           # DB 초기화 스크립트
│   └── init.sql
└── docker-compose.yml
```

## 실행 방법

### Docker로 전체 실행
```bash
docker compose up -d
```

### 개발 환경 (프론트엔드 로컬 + 백엔드/DB Docker)
```bash
# 백엔드, DB만 Docker로 실행
docker compose up -d postgres backend

# 프론트엔드 로컬 실행
cd frontend
npm install
npm run dev
```

### 접속
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api
- 테스트 계정: `test` / `1234`

## API 엔드포인트

| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | /api/auth/login | 로그인 |
| GET | /api/categories | 카테고리 목록 |
| GET/POST | /api/expenses | 지출 목록/등록 |
| PATCH/DELETE | /api/expenses/:id | 지출 수정/삭제 |
| GET/POST | /api/incomes | 수입 목록/등록 |
| PATCH/DELETE | /api/incomes/:id | 수입 수정/삭제 |
| GET | /api/statistics/summary | 기간별 요약 |
| GET | /api/statistics/by-category | 카테고리별 통계 |

## 환경 변수

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=householdledger

# Backend
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

## 개발 과정에서 해결한 이슈

### 1. Vite 7 프록시 문제
- **문제**: Vite 7의 프록시가 `/api` prefix를 자동으로 제거하는 현상
- **해결**: 프록시 대신 프론트엔드에서 직접 백엔드로 요청 (CORS 허용)

### 2. react-day-picker v9 호환성
- **문제**: shadcn/ui의 Calendar 컴포넌트가 react-day-picker v9와 호환되지 않음
- **해결**: classNames 속성명을 v9 스펙에 맞게 수정
  - `caption` → `month_caption`
  - `nav_button_previous/next` → `button_previous/button_next`
  - `day_selected` → `selected`
  - 등

### 3. Docker 환경에서의 네트워크 설정
- **문제**: Docker 컨테이너 간 통신 시 호스트명 설정
- **해결**: docker-compose 서비스명으로 통신 (`backend:3000`)
