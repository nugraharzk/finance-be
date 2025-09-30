
# Family Finance Planner – NestJS Backend (Sprint 1)
**Status:** Auth + Users/Households + Health ready. Transactions/Cashflow/HomeGoals stubs included.

## Quick Start
```bash
pnpm i
cp .env.example .env
docker compose up -d
pnpm prisma:generate && pnpm prisma:migrate
pnpm start:dev
# Swagger UI: http://localhost:3000/docs
```

## Auth
- POST /api/v1/auth/register  { email, password, name }
- POST /api/v1/auth/login     { email, password }
- POST /api/v1/auth/refresh   (Bearer access + body { refreshToken })

## Households
- GET /api/v1/households (Bearer)
- POST /api/v1/households { name } (Bearer)

## Transactions
- GET /api/v1/transactions?from=YYYY-MM-01&to=YYYY-MM-31 (Bearer)
- POST /api/v1/transactions { accountId, amountMinor, trxDate, ... } (Bearer)

> Note: Seed at least one Household and Account to start recording transactions.
