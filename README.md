# Rent Management System (RMS)

A production-ready **Rent Management System** for landlords, built as a scalable monorepo. This repository contains the project foundation — frontend, backend, infrastructure, and development tooling — ready for incremental feature development.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Monorepo** | Bun workspaces |
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn UI |
| **Forms & Validation** | React Hook Form, Zod |
| **Backend** | Node.js, Express, TypeScript |
| **Database ORM** | Prisma (PostgreSQL) |
| **Infrastructure** | Docker, Docker Compose, Caddy |
| **Mobile (planned)** | Android |

## Project Structure

```
RMS/
├── frontend/                 # Next.js 15 application
│   └── src/
│       ├── app/              # App Router pages and layouts
│       ├── components/       # UI, common, and layout components
│       ├── hooks/            # Custom React hooks
│       ├── lib/              # Utilities and configuration helpers
│       ├── services/         # API client and service layer
│       ├── providers/        # React context providers
│       ├── types/            # TypeScript type definitions
│       ├── utils/            # Helper functions
│       ├── constants/        # Application constants
│       ├── styles/           # Additional styles
│       ├── schemas/          # Zod validation schemas
│       ├── store/            # State management
│       └── assets/           # Static assets
├── backend/                  # Express API server
│   ├── prisma/               # Prisma schema and migrations
│   └── src/
│       ├── config/           # Environment and app configuration
│       ├── controllers/      # Route controllers
│       ├── routes/           # API route definitions
│       ├── middleware/       # Express middleware
│       ├── services/         # Business logic layer
│       ├── repositories/     # Data access layer
│       ├── prisma/           # Prisma client setup
│       ├── lib/              # Shared libraries
│       ├── utils/            # Utility functions
│       ├── types/            # TypeScript types
│       ├── validators/       # Request validators
│       ├── constants/        # Application constants
│       ├── interfaces/       # TypeScript interfaces
│       ├── app.ts            # Express application setup
│       └── server.ts         # HTTP server entry point
├── Android/                  # Future Android mobile app (placeholder)
├── .github/workflows/        # CI/CD pipelines
├── docker-compose.yml        # Development Docker stack
├── docker-compose.prod.yml   # Production Docker stack
├── Caddyfile                 # Reverse proxy configuration
├── package.json              # Root workspace configuration
└── README.md
```

## Prerequisites

- [Bun](https://bun.sh/) >= 1.0
- [Docker](https://www.docker.com/) and Docker Compose (for containerized development)
- [Node.js](https://nodejs.org/) >= 20 (optional, Bun is the primary runtime)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd RMS
```

### 2. Configure environment variables

Copy the example environment files and fill in the values:

```bash
cp .env.example .env
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

**Root `.env`** (Docker / infrastructure):

| Variable | Description |
|----------|-------------|
| `POSTGRES_USER` | PostgreSQL username |
| `POSTGRES_PASSWORD` | PostgreSQL password |
| `POSTGRES_DB` | PostgreSQL database name |
| `POSTGRES_PORT` | PostgreSQL port (default: `5432`) |
| `BACKEND_PORT` | Backend server port (default: `5000`) |
| `FRONTEND_PORT` | Frontend server port (default: `3000`) |

**Frontend `.env`**:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_NAME` | Application display name |
| `NEXT_PUBLIC_API_URL` | Backend API base URL |

**Backend `.env`**:

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: `5000`) |
| `NODE_ENV` | Environment (`development` / `production`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Auth secret (reserved for future use) |
| `BETTER_AUTH_URL` | Auth base URL (reserved for future use) |
| `CORS_ORIGIN` | Allowed frontend origin |

### 3. Install dependencies

```bash
bun install
```

### 4. Generate Prisma client

```bash
cd backend && bun run prisma:generate
```

### 5. Run the development servers

**Option A — Local (recommended for development):**

```bash
# From the root directory — starts both frontend and backend
bun run dev
```

**Option B — Docker (full stack with PostgreSQL):**

```bash
bun run docker:dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5000](http://localhost:5000)
- PostgreSQL: `localhost:5432`

## Available Scripts

### Root

| Script | Description |
|--------|-------------|
| `bun run dev` | Start frontend and backend concurrently |
| `bun run dev:frontend` | Start frontend only |
| `bun run dev:backend` | Start backend only |
| `bun run build` | Build both applications |
| `bun run lint` | Lint frontend and backend |
| `bun run format` | Format code with Prettier |
| `bun run type-check` | Run TypeScript checks |
| `bun run docker:dev` | Start development Docker stack |
| `bun run docker:prod` | Start production Docker stack |
| `bun run docker:down` | Stop Docker containers |

### Frontend

| Script | Description |
|--------|-------------|
| `bun run dev` | Start Next.js dev server with Turbopack |
| `bun run build` | Create production build |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run type-check` | Run TypeScript compiler check |

### Backend

| Script | Description |
|--------|-------------|
| `bun run dev` | Start Express dev server with hot reload |
| `bun run build` | Compile TypeScript to `dist/` |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run type-check` | Run TypeScript compiler check |
| `bun run prisma:generate` | Generate Prisma client |
| `bun run prisma:migrate` | Run database migrations |

## API Endpoints

### Health Check

```
GET /api/health
```

**Response:**

```json
{
  "success": true,
  "message": "Backend Running"
}
```

## Architecture

The project follows **clean architecture** principles:

- **Controllers** handle HTTP requests and responses
- **Services** contain business logic (to be added)
- **Repositories** abstract data access (to be added)
- **Middleware** handles cross-cutting concerns (auth, errors, validation)
- **Validators** enforce input validation with Zod

## Roadmap

The following features are planned for future development:

- [ ] Authentication (Better Auth)
- [ ] Database models and migrations
- [ ] User and landlord management
- [ ] Property and room management
- [ ] Tenant management
- [ ] Rent payment tracking
- [ ] Dashboard and analytics
- [ ] Notifications
- [ ] Android mobile app

## License

Private — All rights reserved.
