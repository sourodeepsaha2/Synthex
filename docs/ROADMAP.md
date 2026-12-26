# Synthex Roadmap

This roadmap outlines the phased evolution of Synthex from its monorepo foundation to a production-grade autonomous AI software engineering platform.

## Phase 0 — Monorepo Foundation (Current)

- [x] Monorepo structure (`apps/web`, `apps/api`, `services/agent`, `packages/shared`, `infrastructure/docker`, `docs`, `scripts`)
- [x] Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui baseline
- [x] Express.js + TypeScript strict API baseline with structured error handling and request tracing
- [x] Python FastAPI agent service baseline with typed settings and automated tests
- [x] Strict linting (`eslint` + `typescript-eslint`, `ruff`), environment templates, and health endpoints
- [x] Local Docker Compose definition for PostgreSQL (`pgvector`) and Redis

## Phase 1 — Persistence, Queues & Domain Model

- Initialize Prisma ORM in `apps/api` with PostgreSQL + `pgvector` schema (users, installations, repositories, tasks, execution runs, approval records).
- Configure Redis + BullMQ task queues for asynchronous engineering job dispatch between `apps/api` and `services/agent`.
- Add integration tests and migration scripts.

## Phase 2 — GitHub App Integration & Repository Ingestion

- Implement GitHub App authentication, installation webhooks, and scoped token generation in `apps/api`.
- Build repository cloning, AST-aware code chunking, and `pgvector` embedding indexing pipelines.
- Surface connected repositories and task history in `apps/web`.

## Phase 3 — Autonomous Agent Graph & Sandboxed Execution

- Introduce LangGraph + OpenAI API workflows in `services/agent` (task analysis, planning, code editing, self-review).
- Build ephemeral Docker-isolated execution sandboxes to run repository linters, builds, and test suites safely.
- Implement iterative test-failure debugging loops with step budgets and structured execution traces.

## Phase 4 — Human-in-the-Loop Review & PR Automation

- Stream real-time task progress, terminal output, and unified diffs to `apps/web`.
- Require explicit human approval in the UI before creating branches and opening GitHub Pull Requests.
- Add diff review comments, re-run requests, and audit logging.

## Phase 5 — Production Hardening & AWS Deployment

- Containerize `apps/web`, `apps/api`, and `services/agent` with multi-stage production Dockerfiles.
- Add OpenTelemetry tracing, metrics, rate limiting, and secret management.
- Provision AWS deployment infrastructure (ECS/EKS, RDS with `pgvector`, ElastiCache Redis, CI/CD pipelines).
