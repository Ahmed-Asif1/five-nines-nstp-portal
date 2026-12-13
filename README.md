# NSTP Pulse — Multi-Cloud Startup Portal & Benchmark

[![CI — Typecheck & Smoke Test](https://github.com/Ahmed-Asif1/five-nines-nstp-portal/actions/workflows/ci.yml/badge.svg)](https://github.com/Ahmed-Asif1/five-nines-nstp-portal/actions/workflows/ci.yml)

**NSTP Pulse** is the hands-on startup prototype and multi-cloud benchmark built by **Team Five Nines** for **CS117 — Applications of ICT** (BSCS 16 AB, NUST SEECS, Fall 2026).

It models a lightweight operations portal for an **NSTP Hatch 8 (Islamabad)** startup—combining sample client invoicing, a 10 KB file-upload speed check, a demo role toggle, an offline-mode preview, and a live 3× response-time tester—deployed identically from one shared [Hono](https://hono.dev/) core across edge, serverless, and container platforms.

---

## Live Deployments & Design

| Platform | Live URL | Type |
| --- | --- | --- |
| **Cloudflare Workers** | https://five-nines-nstp-portal.ahmed007asif.workers.dev | Global Edge (V8) |
| **Vercel Serverless** | https://five-nines-nstp-portal.vercel.app | Serverless Node.js |
| **Railway** | https://five-nines-nstp-portal-production.up.railway.app | Docker Container |
| **Netlify** | https://five-nines-nstp-portal.netlify.app | Edge / Serverless |
| **Figma Design Frame** | https://www.figma.com/design/1bpzpuR2UtD5RhU0w4LrXq | Desktop (1440px) & Mobile (390px) |

---

## Measured Results from Islamabad, Pakistan

Full logs and methodology are tracked in [benchmark-results.md](./benchmark-results.md).

| Platform | Deploy Time | Median Response Time | 10 KB Upload Time | Rollback (`v1.1 → v1.0`) |
| --- | ---: | ---: | ---: | ---: |
| **Local Node.js** | — | `5.1 ms` | `14.8 ms` | — |
| **Cloudflare Workers** | `12.0 s` | **`66.0 ms`** *(80.4 ms browser)* | **`59.1 ms`** | **`6.8 s`** (Verified) |
| **Vercel Serverless** | `13.2 s` | **`630.0 ms`** *(475.4 ms browser)* | **`549.5 ms`** | **`6.3 s`** (Verified) |
| **Netlify Serverless** | `15.7 s` *(build)* | **`522.9 ms`** | **`359.1 ms`** | UI 1-click |
| **Railway (Docker)** | `3.5 s` *(upload)* | **`644.2 ms`** *(1257.3 ms browser)* | **`388.8 ms`** | UI 1-click |
| **LocalStack (\$0 AWS S3)** | — | `10240 B` verified | **`1136 ms`** *(10 KB S3)* | — |
| **SQLite (Local DB Lab)** | — | `0.21 ms` *(indexed lookup)* | `6.96 ms` *(100 inserts)* | — |

> **Key takeaway for an Islamabad startup:** Cloudflare Workers delivered **~10× lower latency** than US-East serverless/container hosts because requests terminate at a regional edge PoP instead of crossing to North America.

---

## Architecture

One shared Hono application (`src/app.ts` + `src/ui.ts`) powers every hosting target through thin platform adapters:

```text
src/
├── app.ts                    # Shared Hono routes (/, /api/health, /api/records, /api/echo)
└── ui.ts                     # Mobile-responsive Apple / Material-3 portal UI
adapters/
├── node.ts                   # Local Node.js, Docker, Railway, Microsoft Azure
└── worker.ts                 # Cloudflare Workers entrypoint
api/
└── index.ts                  # Vercel Serverless entrypoint
netlify/
└── edge-functions/app.ts     # Netlify Edge entrypoint
scripts/
├── smoke-test.mjs            # Automated endpoint verification (local, CI, or live URLs)
├── localstack-test.ps1       # $0 local AWS S3 bucket + 10 KB upload lab
└── db-benchmark.mjs          # Standalone SQLite / Docker PostgreSQL / Supabase benchmark
```

---

## Quick Start

```powershell
# 1. Install dependencies
npm install

# 2. Run locally (http://localhost:3000)
npm run dev

# 3. Verify all routes (typecheck + smoke test)
npm run typecheck
npm run smoke

# 4. Run against any live deployment
$env:BASE_URL="https://five-nines-nstp-portal.ahmed007asif.workers.dev"
npm run smoke

# 5. Run standalone database benchmark (SQLite + optional Docker Postgres / Supabase)
npm run db:bench

# 6. Run $0 local AWS S3 lab (with LocalStack running on localhost:4566)
powershell -ExecutionPolicy Bypass -File .\scripts\localstack-test.ps1
```

---

## Privacy & Demo Data Notice

- All invoices and startup names shown in **NSTP Pulse** are **100% fictional NSTP Islamabad sample data**.
- The **Demo Mode** role switch is strictly a UI demonstration—there are **no real passwords, user accounts, or personal data (PII)** stored anywhere in this repository.
- See [ARCHITECTURE.md](./ARCHITECTURE.md) and [benchmark-results.md](./benchmark-results.md) for full technical documentation.
