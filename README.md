# EvalStack

**Technical Hiring, Simplified.**

AI-powered technical hiring infrastructure built as a multi-tenant SaaS monorepo.

## Architecture

```text
├── apps/
│   ├── web/        # React + TypeScript + Vite frontend
│   ├── api/        # Express + TypeScript modular API (routes -> controllers -> services -> repositories)
│   └── worker/     # Independent Node.js + TypeScript worker service
├── packages/
│   └── shared/     # Shared Zod schemas and TypeScript types (@evalstack/shared)
├── docker/         # Dockerfiles for web, api, and worker
├── docker-compose.yml
├── tsconfig.base.json
└── package.json    # npm workspaces root
```

## Quick Start (Docker Compose)

1. Copy `.env.example` to `.env` if not already present:
   ```bash
   cp .env.example .env
   ```
2. Start all services:
   ```bash
   docker compose up --build
   ```
3. Verify services:
   - Web app: `http://localhost:5173`
   - API health endpoint: `http://localhost:4000/api/v1/health`
   - PostgreSQL: `localhost:5432`
   - Redis: `localhost:6379`

## Local Scripts

```bash
npm install
npm run typecheck
npm run build
```

## Step 1 API Endpoints

| Method | Path             | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/api/v1/health` | API health response |
