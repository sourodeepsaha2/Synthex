# Synthex

Synthex is an autonomous AI software engineering agent designed to understand entire GitHub repositories, analyze engineering tasks, plan implementations, modify source code, execute tests, debug failures, review diffs, and generate GitHub pull requests with human approval.

> **Current status:** Phase 0 (Monorepo Foundation). All three core services (`apps/web`, `apps/api`, `services/agent`) are scaffolded with strict typing, linting, environment templates, and health endpoints. GitHub OAuth, database persistence, LLM calls, and LangGraph orchestration are intentionally deferred to upcoming phases.

## Repository Structure

```text
synthex/
├── apps/
│   ├── web/                 # Next.js (App Router) + TypeScript + Tailwind + shadcn/ui
│   └── api/                 # Node.js + Express.js + TypeScript backend API
├── services/
│   └── agent/               # Python + FastAPI AI agent service
├── packages/
│   └── shared/              # Shared TypeScript contracts and constants (@synthex/shared)
├── infrastructure/
│   └── docker/              # Local Docker Compose for PostgreSQL (pgvector) & Redis
├── docs/
│   ├── ARCHITECTURE.md      # System architecture and service boundaries
│   ├── DECISIONS.md         # Initial architectural decision records (ADRs)
│   ├── DEVELOPMENT.md       # Local setup, commands, linting, and troubleshooting
│   └── ROADMAP.md           # Phased delivery plan
├── scripts/
│   └── check-health.sh      # Health verification across all three services
├── .env.example             # Consolidated environment variable template
├── .gitignore
├── package.json             # npm workspaces root configuration
└── tsconfig.base.json       # Shared strict TypeScript compiler defaults
```

## Quick Start

### Prerequisites

- **Node.js** `>= 20` and **npm** `>= 10`
- **Python** `>= 3.11` (`python3.11` recommended)
- **Docker** (optional for Phase 0; required when running PostgreSQL/Redis locally)

### 1. Install Dependencies

```bash
# JavaScript / TypeScript workspaces (apps/web, apps/api, packages/shared)
npm install
npm run build:shared

# Python FastAPI agent service
cd services/agent
python3.11 -m venv .venv
.venv/bin/pip install -e ".[dev]"
cd ../..
```

### 2. Configure Environment Variables

Copy the relevant `.env.example` files as needed:

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
cp services/agent/.env.example services/agent/.env
```

### 3. Start Each Service Independently

Run each command in a separate terminal:

```bash
# Terminal 1 — Frontend (http://localhost:3000)
npm run dev:web

# Terminal 2 — Backend API (http://localhost:4000)
npm run dev:api

# Terminal 3 — Python Agent Service (http://localhost:8000)
npm run dev:agent
```

### 4. Verify Health Endpoints

```bash
npm run verify:health
```

Or check each endpoint directly:

- Web: `GET http://localhost:3000/api/health`
- API: `GET http://localhost:4000/api/health` (and `/api/v1/health`)
- Agent: `GET http://localhost:8000/health` and `GET http://localhost:8000/api/v1/status`

## Documentation

- [Architecture Guide](docs/ARCHITECTURE.md)
- [Architectural Decisions](docs/DECISIONS.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Delivery Roadmap](docs/ROADMAP.md)
