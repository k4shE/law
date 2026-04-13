# Хяналт шалгалтын мэдээллийн сан — Developer Guide

## Prerequisites (нэг удаа суулгах)

| Tool | Version | Татах |
|------|---------|-------|
| Node.js | v18+ (одоо v24 байна) | nodejs.org |
| npm | v9+ (одоо v11 байна) | Node-тай хамт ирнэ |
| Docker Desktop | v29+ | docker.com/products/docker-desktop |
| Git | аливаа | git-scm.com |
| DBeaver (optional) | аливаа | dbeaver.io |

---

## Project structure

```
D:\projects\
├── law\              ← Frontend  (Next.js, port 3001)
└── law-backend\      ← Backend   (NestJS, port 8000)
```

---

## 1. Database — PostgreSQL (Docker)

> **Эхний удаа** container үүсгэх (нэг удаа л хийнэ):
> ```bash
> docker run --name law-pg \
>   -e POSTGRES_PASSWORD=postgres \
>   -e POSTGRES_DB=law_db \
>   -e POSTGRES_USER=postgres \
>   -p 5432:5432 \
>   -d postgres:16
> ```

### Өдөр бүр эхлүүлэх

```bash
# Docker Desktop-ийг нээнэ (taskbar дээрх whale icon)
docker start law-pg
```

### Зогсоох

```bash
docker stop law-pg
```

### DBeaver холболт

| Field    | Value       |
|----------|-------------|
| Host     | localhost   |
| Port     | 5432        |
| Database | law_db      |
| User     | postgres    |
| Password | postgres    |

---

## 2. Backend — law-backend (NestJS, port 8000)

### Эхний удаа тохируулах

```bash
cd D:\projects\law-backend

# Dependencies суулгах
npm install

# Prisma client үүсгэх
npm run db:generate

# Migration ажиллуулах (DB хүснэгт үүсгэнэ)
npm run db:migrate

# Seed data оруулах (байгууллага, хэрэглэгч, жишээ өгөгдөл)
npm run db:seed
```

### Өдөр бүр эхлүүлэх

```bash
cd D:\projects\law-backend
npm run start:dev
```

Server: **http://localhost:8000/api**
Swagger: **http://localhost:8000/api/docs**

### .env файл (D:\projects\law-backend\.env)

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/law_db"

JWT_SECRET="law-inspection-jwt-secret-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

PORT=8000
```

> ⚠️ .env файлыг git-д commit хийхгүй.

### Нэвтрэх мэдээлэл (seed-ийн дараа)

| Username   | Password     | Role      |
|------------|--------------|-----------|
| admin      | Admin1234!   | admin     |
| inspector1 | Inspector1!  | inspector |
| viewer1    | Viewer123!   | viewer    |

### Swagger-ийг хэрхэн ашиглах

1. `POST /api/auth/login` → `access_token` хуулна
2. Дээр баруун талын **Authorize** товч дарна
3. Token оруулах field-д зөвхөн `eyJhb...` (Bearer угтваргүй) оруулна
4. **Authorize** → **Close**
5. Одоо бүх endpoint ажиллана

### Ашигтай npm scripts

```bash
npm run start:dev     # Dev server (hot reload)
npm run build         # Production build
npm run start         # Production server (build хийсний дараа)
npm run db:migrate    # Шинэ migration ажиллуулах
npm run db:generate   # Prisma client дахин үүсгэх
npm run db:seed       # Seed data дахин оруулах
npm run db:studio     # Prisma Studio (browser дахь DB GUI)
```

---

## 3. Frontend — law (Next.js, port 3001)

### Эхний удаа тохируулах

```bash
cd D:\projects\law

# Dependencies суулгах
npm install
```

### Өдөр бүр эхлүүлэх

```bash
cd D:\projects\law
npm run dev
```

App: **http://localhost:3001**

### .env файл (D:\projects\law\.env)

Хэрэв байхгүй бол үүсгэнэ:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

### Ашигтай npm scripts

```bash
npm run dev      # Dev server (hot reload, port 3001)
npm run build    # Production build
npm run start    # Production server (build хийсний дараа)
npm run lint     # ESLint шалгах
```

---

## 4. Өдөр бүрийн ажиллуулах дараалал

```
1. Docker Desktop нээнэ
2. docker start law-pg
3. cd D:\projects\law-backend  →  npm run start:dev
4. cd D:\projects\law          →  npm run dev
5. http://localhost:3001 нээнэ
```

---

## 5. Tech stack

### Backend
| | |
|---|---|
| Framework | NestJS 11 (TypeScript) |
| ORM | Prisma 7 |
| Database | PostgreSQL 16 (Docker) |
| Auth | JWT (access 15min + refresh 7 days) |
| Validation | class-validator + class-transformer |
| Docs | Swagger / OpenAPI |
| Password | bcrypt |

### Frontend
| | |
|---|---|
| Framework | Next.js 16 (Pages Router, TypeScript) |
| State | Zustand (auth + filters) |
| Server state | TanStack React Query |
| HTTP | Axios |
| Forms | react-hook-form + Zod |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |

---

## 6. API endpoints хураангуй

| Method | Endpoint | Auth | Тайлбар |
|--------|----------|------|---------|
| POST | /api/auth/login | — | Нэвтрэх |
| POST | /api/auth/refresh | — | Token сунгах |
| POST | /api/auth/logout | ✓ | Гарах |
| GET | /api/organizations | ✓ | Байгууллагын жагсаалт |
| GET | /api/inspection-plans | ✓ | Төлөвлөгөөний жагсаалт |
| GET | /api/inspections | ✓ | Хяналт шалгалтын жагсаалт |
| GET | /api/violations | ✓ | Зөрчлийн жагсаалт |
| GET | /api/dashboard/stats | ✓ | Dashboard статистик |

CRUD (GET/POST/PATCH/DELETE) бүгд дэмждэг.
Query params: `?year=2026&orgId=...&search=...&page=1&pageSize=20`

---

## 7. Түгээмэл асуудал

**Backend эхлэхгүй байвал:**
- Docker Desktop ажиллаж байна уу? → `docker start law-pg`
- `.env` файл байна уу? `DATABASE_URL` зөв байна уу?

**Frontend login болохгүй байвал:**
- Backend ажиллаж байна уу? (`http://localhost:8000/api`)
- CORS: frontend `localhost:3001`-с ажиллаж байна уу?

**Prisma алдаа гарвал:**
```bash
npm run db:generate   # client дахин үүсгэх
npm run db:migrate    # migration дахин ажиллуулах
```

**DB-г бүрэн дахин эхлүүлэх:**
```bash
docker stop law-pg && docker rm law-pg
# Дараа нь дахин docker run ... (дээрхийг харна уу)
npm run db:migrate
npm run db:seed
```
