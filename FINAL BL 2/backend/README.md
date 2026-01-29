# FINAL BL 2 – Backend (Internal)

## What this backend does
- Central PostgreSQL database for all BL records
- Login (JWT)
- Create/Update/List/Delete (soft delete) BL records
- Auto-generate BL number: `GWL-YYYY-000001` (prefix configurable)

## Quick start (Docker)
From this `backend/` folder:

1) Copy env:
```bash
cp .env.example .env
```

2) Start:
```bash
docker compose up -d
```

The API will be available at:
- `http://localhost:8080/api/health`

## Default admin user (seed)
When Docker starts, it seeds a default user:
- Email: `admin@gwl.local`
- Password: `admin12345`

You can change it via environment variables:
- `SEED_ADMIN_EMAIL`
- `SEED_ADMIN_PASSWORD`
- `SEED_ADMIN_NAME`

## API base
All endpoints are under `/api`.

### Auth
- `POST /api/auth/login`
- `GET /api/auth/me`

### BL
- `GET /api/bl?search=&page=&pageSize=`
- `POST /api/bl`
- `GET /api/bl/by-number/:blNumber`
- `PATCH /api/bl/by-number/:blNumber`
- `POST /api/bl/by-number/:blNumber/print`
- `DELETE /api/bl/by-number/:blNumber` (soft delete)
