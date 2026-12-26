# Synthex Architecture

## 1. System Overview

Synthex separates user interaction, application state management, and autonomous code execution into three distinct services within a single monorepo. This separation keeps the Node.js control plane responsive while allowing Python-native AI orchestration and isolated test execution to scale independently.

```text
+-----------------------+        HTTP/JSON        +-----------------------+
|   Frontend (Web)      | ----------------------> |   Backend API         |
|   Next.js App Router  |                         |   Node.js / Express   |
|   Port: 3000          |                         |   Port: 4000          |
+-----------------------+                         +-----------+-----------+
                                                              |
                                      +-----------------------+-----------------------+
                                      |                       |                       |
                                      v                       v                       v
                          +-------------------+   +-----------------------+   +-----------------------+
                          | PostgreSQL        |   | Redis / BullMQ        |   | AI Agent Service      |
                          | + pgvector        |   | Async Task Queue      |   | Python / FastAPI      |
                          | Port: 5432        |   | Port: 6379            |   | Port: 8000            |
                          +-------------------+   +-----------------------+   +-----------------------+
```

## 2. Service Responsibilities

### `apps/web` — Frontend Control Plane

- **Stack:** Next.js (App Router), React, TypeScript (strict), Tailwind CSS, shadcn/ui.
- **Owns:** Responsive application shell (sidebar navigation, top bar, workspace container) covering `Overview`, `Repositories`, `Tasks`, `Agent Activity`, `Pull Requests`, and `Settings`, plus task submission flows, execution log streaming, diff inspection, and human-in-the-loop pull request approval.
- **Boundary:** Communicates with `apps/api` over versioned HTTP APIs. Never holds GitHub App private keys, LLM API keys, or direct database credentials.

### `apps/api` — Application Backend & Orchestration Gateway

- **Stack:** Node.js, Express.js, TypeScript (strict), Zod (runtime validation); Prisma ORM + BullMQ in upcoming phases.
- **Owns:** Versioned API gateway (`/api/v1`), operational health (`GET /api/health`), request tracing and structured request logging, authentication/authorization, GitHub App webhooks and PR creation, PostgreSQL persistence, and enqueuing long-running engineering jobs onto Redis/BullMQ.
- **Boundary:** Does not run LLM prompts or untrusted repository test suites in-process; delegates AI workflows to `services/agent`.

### `services/agent` — Autonomous AI Engineering Service

- **Stack:** Python 3.11+, FastAPI, Pydantic Settings, Uvicorn; LangGraph + OpenAI API + sandboxed execution runners in upcoming phases.
- **Owns:** Health and capability reporting (`GET /health`, `GET /api/v1/status`), repository indexing/embeddings, task analysis, multi-step planning, patch generation, test execution, iterative failure debugging, and self-review before returning proposed diffs.
- **Boundary:** Independent HTTP service with centralized exception handling and sandboxed workspaces. Never merges pull requests autonomously without explicit approval mediated by `apps/api`.

### `packages/shared` — Shared TypeScript Contracts

- **Package:** `@synthex/shared`
- **Owns:** Shared API response/error types (`HealthResponse`, `ApiErrorResponse`, `API_VERSION`) consumed by both `apps/web` and `apps/api` to prevent contract drift.
- **Constraint:** Zero runtime dependencies and no framework-specific code.

### `infrastructure/docker` — Local Backing Services

- Provides `docker-compose.yml` for PostgreSQL 16 with the `pgvector` extension enabled (`pgvector/pgvector:pg16`) and Redis 7 (`redis:7-alpine`).
- Prepares the local environment for database migrations, vector search, and BullMQ job queues in Phase 1+.

## 3. Key Architectural Decisions

1. **Monorepo with npm Workspaces + Isolated Python Virtualenv:**
   - JavaScript/TypeScript packages (`apps/web`, `apps/api`, `packages/shared`) share a single lockfile and strict compiler baseline (`tsconfig.base.json`) via native npm workspaces without extra build-tool overhead.
   - `services/agent` uses a standard PEP 621 `pyproject.toml` and isolated `.venv` so Python tooling (`uvicorn`, `ruff`, `pytest`) stays idiomatic and decoupled from Node.js.
2. **Unified Health Check Contract:**
   - All three services expose a consistent JSON health schema (`status`, `service`, `version`, `environment`, `timestamp`, `uptimeSeconds`) to simplify local verification, container healthchecks, and future AWS ALB/ECS readiness probes.
3. **Fail-Fast Configuration Validation:**
   - `apps/api` validates environment variables at startup with Zod (`src/config/env.ts`).
   - `services/agent` validates configuration with `pydantic-settings` (`app/core/config.py`).
   - Secrets are never hardcoded or committed to Git.
4. **Centralized Operational Error Handling:**
   - `apps/api` attaches an `x-request-id` header to every request, normalizes 404/500 responses into `ApiErrorResponse`, and suppresses stack traces outside development.
   - `services/agent` installs a global exception handler returning the same structured error envelope.
