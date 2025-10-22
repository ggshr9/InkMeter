# InkMeter

Modern rubric-first evaluation engine for long-form scripts. The monorepo ships an MVP slice with a Hono-based API, Tailwind/shadcn-inspired web dashboard, and typed schemas/clients so the flow is ready for multi-agent + RAG upgrades.

## Structure

- `apps/api` – Node 20 + Hono server exposing `/ingest`, `/evaluate`, `/report/:id`, `/healthz`
- `apps/web` – Vite + React + Tailwind UI with Overview, Document Detail, and Settings pages
- `packages/schemas` – Zod schemas & TypeScript types for all payloads
- `packages/clients` – Fetch-based SDK backed by the schemas
- `packages/design-tokens` – design tokens consumed by the web app
- `packages/prompts`, `packages/rubrics` – prompt/rubric templates (including extras bundle)
- `samples/report.json` – canonical mock report used by both API + web
- `docs/` – PRD, architecture, guides, and roadmap

## Prerequisites

- Node.js **20 LTS**
- pnpm `>= 9`

## Getting Started

```bash
pnpm install
pnpm dev
# API on http://localhost:8787
# Web on http://localhost:5173
```

The root `dev` target uses Turbo to run the API and web dev servers concurrently.

### Environment

Copy `.env.example` to `.env` at the repo root to tweak runtime configuration:

- `PORT` – API port (default `8787`)
- `ENABLE_RAG` – feature flag seam for retrieval flow (default `false`)
- `DATABASE_URL`, `OBJECT_STORE_BUCKET` – placeholders for upcoming integrations

## Available Scripts

- `pnpm dev` – run API + web in watch mode
- `pnpm build` – build API (TypeScript), web (Vite), and shared packages
- `pnpm typecheck` – TypeScript checks across packages
- `pnpm lint` – placeholder lint pipeline (`|| true` in CI until rules land)
- `pnpm test` – reserved for future test suite

## API Contracts

All handlers validate requests/responses with Zod:

- `POST /ingest` – parse uploaded script text, returning doc id + stats
- `POST /evaluate` – spin up stub evaluation task (returns `task_id`)
- `GET /report/{task_id}` – return structured report (stub uses `samples/report.json`)
- `GET /healthz` – health probe with uptime + timestamp

Parser, retriever, agent, and judge modules are wired with replaceable seams so the M2 RAG/agent pipeline can drop in without reshuffling routes.

## Front-End Snapshot

The React dashboard consumes `samples/report.json` (validated with the shared schema) and renders:

- Score grid styled with InkMeter tokens
- Priority issue cards linking to script anchors
- SVG curve preview for tension/sentiment
- Script reader stub that surfaces evidence anchors
- Settings page with local-only toggles for RAG + locale

## Continuous Integration

`.github/workflows/ci.yml` runs on Node 20 with pnpm installation. Build, typecheck, lint, and test steps are soft-failing (`|| true`) for the early iterations.
