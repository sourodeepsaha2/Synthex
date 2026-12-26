# Synthex Development Guide

## Prerequisites

| Tool    | Minimum Version            | Purpose                                   |
| ------- | -------------------------- | ----------------------------------------- |
| Node.js | 20.x (tested on 22.x)      | `apps/web`, `apps/api`, `packages/shared` |
| npm     | 10.x                       | Monorepo workspace management             |
| Python  | 3.11+ (3.11 recommended)   | `services/agent`                          |
| Docker  | 24+ (optional for Phase 0) | Local PostgreSQL (`pgvector`) and Redis   |

## Initial Setup

### 1. Install Node.js Workspaces

From the repository root:

```bash
npm install
npm run build:shared
```

> `packages/shared` must be built once before building `apps/api` so TypeScript declarations (`dist/*.d.ts`) exist.

### 2. Set Up the Python Agent Service

```bash
cd services/agent
python3.11 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -e ".[dev]"
cd ../..
```

_(If you use `uv`, you can alternatively run `uv venv --python 3.11 .venv && uv pip install --python .venv/bin/python -e ".[dev]"`.)_

### 3. Configure Environment Variables

All services run out-of-the-box in development mode with safe non-secret defaults. To bootstrap local environment files without overwriting existing configs:

```bash
npm run setup:env
```

Never commit `.env` or `.env.local` files.

## Continuous Integration

GitHub Actions (`.github/workflows/ci.yml`) runs automatically on pushes and pull requests to `main`:

- **TypeScript Workspaces (`typescript`)**: `npm ci`, `build:shared`, Prettier format check, ESLint, strict `tsc --noEmit`, production builds, and Express API tests (`node:test`).
- **Python Agent Service (`python-agent`)**: `pip install -e ".[dev]"`, `ruff check`, `ruff format --check`, and `pytest`.

## Running Services Independently

Each service can be started standalone from the repository root or from its own directory:

### Frontend (`apps/web`, port `3000`)

```bash
npm run dev:web
# or
cd apps/web && npm run dev
```

Health check: `GET http://localhost:3000/api/health`

### Backend API (`apps/api`, port `4000`)

```bash
npm run dev:api
# or
cd apps/api && npm run dev
```

Health checks: `GET http://localhost:4000/api/health` and `GET http://localhost:4000/api/v1/health`

### AI Agent Service (`services/agent`, port `8000`)

```bash
npm run dev:agent
# or
cd services/agent && .venv/bin/uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Health & status endpoints: `GET http://localhost:8000/health` and `GET http://localhost:8000/api/v1/status`

## Local Backing Infrastructure (Optional in Phase 0)

Start PostgreSQL (with `pgvector`) and Redis via Docker Compose:

```bash
docker compose -f infrastructure/docker/docker-compose.yml up -d
```

Stop and remove containers:

```bash
docker compose -f infrastructure/docker/docker-compose.yml down
```

## Linting, Typechecking, Building, and Testing

Run all quality checks from the repository root:

```bash
# Formatting check (Prettier + Ruff format)
npm run format:check

# Auto-format all TypeScript, JSON, Markdown, CSS, and Python files
npm run format

# TypeScript + Python linting
npm run lint

# TypeScript strict typechecking across all workspaces
npm run typecheck

# Production builds (shared -> api -> web)
npm run build

# Automated tests (Express API + FastAPI Agent)
npm run test

# Health check verification (while all 3 services are running)
npm run verify:health
```

### Python-Specific Commands (inside `services/agent`)

```bash
.venv/bin/ruff check .
.venv/bin/ruff format --check .
.venv/bin/pytest
```

## Adding shadcn/ui Components

`apps/web/components.json` is pre-configured. To add new components when building UI features:

```bash
cd apps/web
npx shadcn@latest add button
```
