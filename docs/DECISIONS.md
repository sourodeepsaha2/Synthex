# Synthex Architectural Decisions (ADRs)

This document records the foundational engineering decisions made during Day 1 setup, along with their context and trade-offs.

---

## ADR-001: Native npm Workspaces + Isolated Python Virtual Environment

- **Status:** Accepted
- **Context:** Synthex spans TypeScript packages (`apps/web`, `apps/api`, `packages/shared`) and a Python service (`services/agent`).
- **Decision:** Use native **npm workspaces** for all JavaScript/TypeScript packages and a standard PEP 621 `pyproject.toml` with an isolated `.venv` (Python 3.11+) for `services/agent`.
- **Rationale:**
  - Zero extra monorepo meta-tooling (e.g., Turborepo/Nx) is needed at foundation scale while retaining a single lockfile, workspace linking, and shared strict TypeScript compiler defaults (`tsconfig.base.json`).
  - Keeping Python decoupled from Node tooling avoids brittle cross-ecosystem wrappers and allows standard `pip`, `uv`, `ruff`, and `pytest` workflows.
- **Consequences:** Build ordering (`packages/shared` before `apps/api`) is explicitly encoded in root `package.json` scripts. If build graph complexity grows in later phases, a task runner can be layered on without changing directory layout.

---

## ADR-002: Strict Separation Between Express Control Plane and FastAPI Agent Service

- **Status:** Accepted
- **Context:** Synthex needs both a high-reliability web backend (auth, GitHub App webhooks, persistence, job orchestration) and an AI/execution runtime (code analysis, LLM workflows, sandboxed test execution).
- **Decision:** Run `apps/api` (Node.js/Express/TypeScript) and `services/agent` (Python/FastAPI/Pydantic) as independently deployable services communicating over versioned HTTP APIs and (in future phases) asynchronous queues.
- **Rationale:**
  - Keeps long-running AI reasoning and untrusted repository test execution isolated from user-facing API latency and credentials.
  - Plays to each ecosystem's strengths: TypeScript + Prisma + BullMQ for web/API state and Python + Pydantic + LangGraph for AI orchestration.
- **Consequences:** Cross-service contracts (such as health/status payloads and error envelopes) must stay synchronized. `packages/shared` enforces TypeScript contracts while Pydantic models enforce Python boundaries.

---

## ADR-003: Versioned API Prefixes and Standardized Health / Error Envelopes

- **Status:** Accepted
- **Context:** Multiple services must expose predictable operational endpoints for local verification, container orchestrators, and future AWS load balancers.
- **Decision:**
  - `apps/web` exposes `GET /api/health`.
  - `apps/api` exposes `GET /api/health`, `GET /health`, and mounts versioned routes under `/api/v1` (starting with `GET /api/v1/health`).
  - `services/agent` exposes `GET /health` and versioned routes under `/api/v1` (starting with `GET /api/v1/status` and `GET /api/v1/health`).
  - All operational errors return `{ "error": { "code": "...", "message": "...", "requestId"?: "..." } }`.
- **Rationale:** Consistent envelopes simplify client error handling, observability, and zero-downtime API evolution.

---

## ADR-004: Fail-Fast Configuration Validation Without Hardcoded Secrets

- **Status:** Accepted
- **Context:** Misconfigured ports, origins, or missing secrets cause subtle runtime failures if read ad-hoc from `process.env` or `os.environ`.
- **Decision:**
  - Validate environment variables at startup using **Zod** (`apps/api/src/config/env.ts`) and **Pydantic Settings** (`services/agent/app/core/config.py`).
  - Commit only `.env.example` templates; ignore all `.env` / `.env.local` files via `.gitignore`.
- **Rationale:** Prevents invalid startup states and enforces secret hygiene from Day 1.

---

## ADR-005: Honest Application Shell Without Mock Data

- **Status:** Accepted
- **Context:** Foundation UIs often accumulate fake charts, hardcoded counts, or dead action buttons that obscure actual implementation progress.
- **Decision:** Build the complete responsive Synthex application shell (sidebar navigation, top bar, workspace layout) with all six core routes (`Overview`, `Repositories`, `Tasks`, `Agent Activity`, `Pull Requests`, `Settings`), where unimplemented modules explicitly display their planned milestone scope instead of fake data.
- **Rationale:** Establishes real App Router navigation and component boundaries immediately while preserving engineering honesty.

---

## ADR-006: Deferred External Integrations (Day 1 Boundary)

- **Status:** Accepted
- **Context:** Prematurely adding unconfigured database clients, LLM SDKs, or OAuth scaffolding increases maintenance burden and dependency risk.
- **Decision:** Defer Prisma ORM, BullMQ workers, GitHub App OAuth, OpenAI API, and LangGraph dependencies until their dedicated implementation milestones, while provisioning `infrastructure/docker/docker-compose.yml` (PostgreSQL with `pgvector` and Redis) so backing services are ready on Day 2.
- **Rationale:** Keeps the Day 1 foundation lean, fast to install, and 100% verifiable without external API keys.
