# ARCHITECTURE.md — NSTP Pulse (`five-nines-nstp-portal`)

## 1. Product Identity & Purpose
**App Name:** **NSTP Pulse** *(Five Nines — NSTP Startup Portal Demo)*  
**Suggested GitHub Repo:** `five-nines-nstp-portal` (Public)

NSTP Pulse models the exact startup described in our CS117 proposal: a small 4–6 person NSTP Islamabad startup whose customers view records, submit uploads, and expect fast, reliable access even on weak networks. It combines a clean, realistic mini-portal UI with a built-in **Cloud & Latency Benchmark** drawer so every screenshot doubles as both a product demo and primary technical evidence.

```
                  ┌──────────────────────────────────────────────┐
                  │            src/app.ts (Hono Core)            │
                  │  GET  /             -> NSTP Pulse Portal UI  │
                  │  GET  /api/health   -> Host, version, time   │
                  │  GET  /api/records  -> Sample NSTP records   │
                  │  POST /api/echo     -> Simulated upload test │
                  └──────────────────────┬───────────────────────┘
                                         │
       ┌──────────────┬──────────────┬───┴──────────┬──────────────┐
       ▼              ▼              ▼              ▼              ▼
  adapters/      api/           adapters/      netlify/       scripts/
  node.ts        index.ts       worker.ts      edge-functions localstack-test.ps1
  (Docker,       (Vercel CLI)   (Cloudflare    /app.ts        db-benchmark.mjs
   Railway,                      Wrangler)     (Netlify CLI)  (SQLite/PG/Supabase)
   Azure)
```

---

## 2. Directory Layout
```text
PROJECT/App/
├── AGENTS.md                     # Agent instructions, CLIs, ethics & safety rules
├── ARCHITECTURE.md               # This file
├── package.json                  # Hono + @hono/node-server + scripts
├── tsconfig.json
├── Dockerfile                    # Node 22 Alpine image (Railway / Azure / local)
├── wrangler.toml                 # Cloudflare Workers config
├── vercel.json                   # Vercel routing config
├── netlify.toml                  # Netlify Edge Function config
├── .github/
│   └── workflows/
│       └── ci.yml                # Automated typecheck + smoke test on push
├── src/
│   ├── app.ts                    # Shared Hono routes + mock NSTP records
│   └── ui.ts                     # Clean Apple/Material-3 NSTP Pulse portal HTML/CSS/JS
├── adapters/
│   ├── node.ts                   # Node HTTP server (local, Docker, Railway, Azure)
│   └── worker.ts                 # Cloudflare Workers entrypoint
├── api/
│   └── index.ts                  # Vercel Serverless Function entrypoint
├── netlify/
│   └── edge-functions/
│       └── app.ts                # Netlify Edge Function entrypoint
├── scripts/
│   ├── smoke-test.mjs            # Automated endpoint verification (local & CI)
│   ├── localstack-test.ps1       # $0 local AWS S3 bucket + upload lab
│   └── db-benchmark.mjs          # Optional standalone DB timing test (SQLite / PG / Supabase)
└── benchmark-results.md          # Recorded timings, latencies, rollbacks & DB results
```

---

## 3. UI & Functional Sections (`GET /`)
Designed in our Five Nines visual system (`#F3F5F9` mist canvas, `#FFFFFF` rounded cards, `#4F46E5` indigo accent, `#14161F` obsidian highlights, mobile-responsive):

1. **Top Navigation Bar:**
   - Brand mark: **NSTP Pulse** + `99.999% Target` pill
   - Live hosting badge: `Hosted on: <PLATFORM_NAME>` + `Version: <APP_VERSION>` (`v1.0` / `v1.1`)
   - Mock Auth pill: `Demo Mode · Signed in as Startup Member` (no real auth/PII; illustrates Area 3)
2. **Startup Portal Preview (left/top cards):**
   - **Recent Startup Records** (`GET /api/records`): 4 clean fictional NSTP client/invoice records (shows structured database data concept for Area 2).
   - **Simulated File Upload Check** (`POST /api/echo`): Button to send a 10 KB mock document payload and display upload round-trip time (shows object storage / upload path without storing real files).
3. **Live Cloud & Network Benchmark Panel (right/bottom card):**
   - Displays `Platform`, `Runtime`, `Version`, and `Server Timestamp`.
   - **"Run 3× Ping Test"** button → calls `GET /api/health` 3 times and prints each ping + **Median Latency (ms)** from Islamabad.
   - **Weak-Network Indicator:** Clean offline/online browser status pill (`navigator.onLine`) illustrating Area 4.

---

## 4. Standalone Local/Cloud Database Benchmark (`scripts/db-benchmark.mjs`)
*Kept completely separate from the web app so hosting deployments remain 100% stateless and zero-config.*

When run locally (`node scripts/db-benchmark.mjs`), it benchmarks a simple 100-row insert + indexed lookup across any configured targets:
1. **SQLite (Local file)** — built-in / zero-setup baseline (Option C / local prototype).
2. **PostgreSQL (Local Docker container)** — self-managed Postgres baseline (`docker run -e POSTGRES_PASSWORD=demo -p 5432:5432 postgres:16-alpine`).
3. **Supabase Free (Optional `SUPABASE_DB_URL` env var)** — managed cloud Postgres latency from Pakistan (Option A).

Outputs a clean markdown table ready to paste into `benchmark-results.md` and Huraira's report appendix.

---

## 5. Deployment Targets & CLI Flows
1. **Vercel:** `vercel` → `vercel --prod` → bump `APP_VERSION=v1.1` → redeploy → `vercel rollback`.
2. **Cloudflare Workers:** `wrangler deploy` → bump `APP_VERSION=v1.1` → redeploy → `wrangler rollback`.
3. **Netlify:** `netlify deploy --prod` → bump `APP_VERSION=v1.1` → redeploy → restore previous deploy.
4. **Railway:** Connect GitHub repo (`five-nines-nstp-portal`) with `Dockerfile` → observe live URL & trial meter.
5. **Microsoft Azure (\$100 credit):** Deploy container via `az containerapp up` or Azure App Service → count config steps, capture screenshots → immediately delete Resource Group.
6. **LocalStack (\$0 AWS Lab):** `localstack start -d` → run `scripts/localstack-test.ps1` → capture mock S3 bucket & upload output.
