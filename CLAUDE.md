# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

가계부(Household Ledger) - 가계부 웹 애플리케이션으로 지출/수입 관리 및 통계 기능 제공.

- **Frontend:** React 19 + Vite 7 + TypeScript + Tailwind CSS 4 + Radix UI
- **Backend:** NestJS 11 + TypeORM + PostgreSQL 16
- **Container:** Docker Compose

## Development Commands

### Docker (Full Stack)
```bash
docker compose up              # 전체 서비스 시작
docker compose restart frontend # 프론트엔드 재시작
docker compose logs -f backend  # 백엔드 로그 확인
```

### Frontend (./frontend)
```bash
npm run dev      # Vite 개발 서버 (:5173)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint
```

### Backend (./backend)
```bash
npm run start:dev   # 개발 모드 (watch)
npm run build       # TypeScript 컴파일
npm run lint        # ESLint
npm run format      # Prettier
```

## Architecture

### Frontend Structure
```
frontend/src/
├── pages/          # 페이지 컴포넌트 (LoginPage, ExpensePage, IncomePage, StatisticsPage)
├── components/
│   ├── ui/         # Radix UI 래퍼 (button, input, card, dialog 등)
│   ├── layout/     # MainLayout, Header
│   ├── expense/    # 지출 관련 컴포넌트
│   └── income/     # 수입 관련 컴포넌트
├── services/       # API 클라이언트 (axios)
├── contexts/       # AuthContext
├── hooks/          # useExpenses, useCategories (React Query 기반)
└── types/          # TypeScript 타입 정의
```

- Path alias: `@/` → `./src/`
- React Query: staleTime 1분, retry 1회
- 인증: AuthContext로 보호된 라우트

### Backend Structure
```
backend/src/
├── modules/
│   ├── auth/       # 인증 (login, validate)
│   ├── category/   # 카테고리 CRUD
│   ├── expense/    # 지출 CRUD
│   ├── income/     # 수입 CRUD
│   └── statistics/ # 통계 API
├── common/         # filters, interceptors, decorators, guards
├── app.module.ts   # TypeORM 설정 포함
└── main.ts         # Global prefix '/api', validation pipe, CORS
```

- 각 모듈: module, controller, service, entity, dto 패턴
- Global API prefix: `/api`
- Validation: class-validator + class-transformer

### Database (PostgreSQL)
- **users**: 사용자 계정
- **categories**: 지출/수입 카테고리 (type: 'expense' | 'income')
- **expenses**: 지출 기록 (user_id, category_id, amount, date)
- **incomes**: 수입 기록 (user_id, category_id, amount, date)

테스트 계정: username=`test`, password=`1234`

## Environment Variables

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

# Frontend (Docker)
VITE_API_URL=http://localhost:3000
```

## API Endpoints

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
