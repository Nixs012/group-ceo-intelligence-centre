# Group CEO Intelligence Centre (GCIC) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the foundation of the GCIC monorepo, including directory structure, PostgreSQL/Docker setup, and basic application skeletons (Next.js & NestJS).

**Architecture:** Modular monorepo using npm workspaces. Backend uses NestJS + Drizzle ORM + PostgreSQL. Frontend uses Next.js + Tailwind + shadcn/ui.

**Tech Stack:** TypeScript, Next.js, NestJS, PostgreSQL 16, Drizzle ORM, Docker.

**Spec:** [Project Specification](https://github.com/Nixs012/group-ceo-intelligence-centre)

## Global Constraints
- Node.js v24.13.0
- npm 11.9.0
- PostgreSQL 16
- Docker 29.5.3
- Never commit .env files.
- Restrict CORS to configured development origins.
- Backend global API prefix: /api/v1.

## Review Focus
- Docker/DB connectivity: Backend must properly wait for Postgres to be ready.
- Secret management: Validate that .env.* files are ignored by git.
- Monorepo dependency management: Shared types must be correctly linked via `package.json` workspaces.
- Security: CORS configuration and no hardcoded credentials in code or API.
- Port conflicts: Ensure dev ports do not clash.

---

### Task 1: Initialize Monorepo and Repository Structure

**Files:**
- Create: `package.json` (root)
- Create: `apps/web/package.json`
- Create: `apps/api/package.json`
- Create: `packages/shared/package.json`
- Create: `.gitignore`

**Interfaces:**
- N/A

- [ ] **Step 1: Initialize root package.json with workspaces**
- [ ] **Step 2: Create folder structure and basic package.json files**
- [ ] **Step 3: Setup .gitignore to include .env* and node_modules**
- [ ] **Step 4: Commit**

### Task 2: Configure Docker/Database

**Files:**
- Create: `infra/docker/docker-compose.yml`
- Create: `.env.example`

**Interfaces:**
- Produces: PostgreSQL service on port 5432.

- [ ] **Step 1: Write `infra/docker/docker-compose.yml`**
- [ ] **Step 2: Write `.env.example`**
- [ ] **Step 3: Test docker-compose up**
- [ ] **Step 4: Commit**

### Task 3: Setup Shared Package

**Files:**
- Create: `packages/shared/src/index.ts`
- Create: `packages/shared/tsconfig.json`

**Interfaces:**
- Produces: Shared TypeScript types (to be used by apps/web and apps/api).

- [ ] **Step 1: Write `packages/shared/src/index.ts`**
- [ ] **Step 2: Setup `packages/shared/package.json` (name, version)**
- [ ] **Step 3: Commit**

### Task 4: Setup Backend Skeleton (NestJS)

**Files:**
- Create: `apps/api/src/main.ts`
- Create: `apps/api/src/app.module.ts`
- Create: `apps/api/src/health/health.controller.ts`
- Create: `apps/api/drizzle.config.ts`

**Interfaces:**
- Consumes: PostgreSQL credentials from `.env`
- Produces: API health endpoint `/api/v1/health`

- [ ] **Step 1: Initialize NestJS in `apps/api`**
- [ ] **Step 2: Implement `/api/v1/health` endpoint**
- [ ] **Step 3: Integrate Drizzle ORM**
- [ ] **Step 4: Create initial migration (organization/companies tables)**
- [ ] **Step 5: Run migration**
- [ ] **Step 6: Commit**

### Task 5: Setup Frontend Skeleton (Next.js)

**Files:**
- Create: `apps/web/src/app/page.tsx`
- Create: `apps/web/tailwind.config.ts`

**Interfaces:**
- Consumes: API health check

- [ ] **Step 1: Initialize Next.js in `apps/web`**
- [ ] **Step 2: Build dashboard shell (layout, sidebar, cards)**
- [ ] **Step 3: Commit**

### Task 6: Final Verification

**Files:**
- N/A

**Interfaces:**
- N/A

- [ ] **Step 1: Verify dependency installation**
- [ ] **Step 2: Run frontend and backend concurrently**
- [ ] **Step 3: Verify health endpoint**
- [ ] **Step 4: Verify migration run**
- [ ] **Step 5: Production build test**
- [ ] **Step 6: Commit**
