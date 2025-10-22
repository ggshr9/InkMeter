# InkMeter Starter Kit

This starter includes:
- **samples/report.json** (mock evaluation output)
- **packages/rubrics/**, **packages/prompts/** (rubric & prompt templates)
- **apps/api** (minimal Node http server exposing /ingest /evaluate /report)
- **apps/web** (Vite + React demo that renders scores & issues)

## Run locally
```bash
pnpm i
pnpm dev
# api on http://localhost:8787 , web on http://localhost:5173
```
