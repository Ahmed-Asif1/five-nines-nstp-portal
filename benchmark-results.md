# Benchmark Results — NSTP Pulse (`five-nines-nstp-portal`)

**Team:** Team Five Nines (CS117 Applications of ICT, BSCS 16 AB, NUST SEECS — Fall 2026)  
**Test Location:** Islamabad, Pakistan  
**GitHub Repo (Public + Green CI):** https://github.com/Ahmed-Asif1/five-nines-nstp-portal  
**Figma Design Frame (Desktop & Mobile):** https://www.figma.com/design/1bpzpuR2UtD5RhU0w4LrXq  
**App Version Baseline:** `v1.0` → `v1.1` → rollback to `v1.0`

---

## 1. Multi-Platform Deployment & Latency Benchmark

| Platform | Tier / Cost | Config Steps | Deploy Time (s) | Ping 1 (ms) | Ping 2 (ms) | Ping 3 (ms) | Median RTT (ms) | 10 KB Upload RTT (ms) | Live URL & Screenshot | Free-Tier Catches / Notes |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| **Local Node.js** | \$0 (Local) | 1 | — | 5.1 | 5.1 | 5.1 | 5.1 | 14.8 | `http://localhost:3000` | Zero-network-hop baseline (`npm run dev`) |
| **Cloudflare Workers** | Free (\$0) | 1 (`wrangler deploy`) | 12.0 | 266.5 | 66.0 | 53.3 | **66.0** *(80.4 browser)* | **59.1** *(50.1 browser)* | https://five-nines-nstp-portal.ahmed007asif.workers.dev (`Photos/04-cloudflare-live-benchmark.png`) | Fastest from Islamabad (Edge PoP near PK); 22.98 KiB gzipped; 100k req/day free |
| **Vercel Serverless** | Hobby (\$0) | 1 (`vercel --prod`) | 13.2 | 1112.3 | 607.7 | 630.0 | **630.0** *(475.4 browser)* | **549.5** *(728.7 browser)* | https://five-nines-nstp-portal.vercel.app (`Photos/01-vercel-live-benchmark.png`) | Runs in `iad1` (US East) on Hobby tier; ESM `.js` import specifiers required; non-commercial Hobby tier |
| **Railway (Docker)** | Trial (\$5 credit) | 2 (`railway init` + `up`) | 3.5 *(upload)* | 954.9 | 644.2 | 396.3 | **644.2** *(1257.3 browser)* | **388.8** *(950.2 browser)* | https://five-nines-nstp-portal-production.up.railway.app (`Photos/02-railway-live-benchmark.png`) | Auto-detected `Dockerfile`; watch \$5 trial credit meter |
| **Netlify Serverless** | Free (\$0) | 2 (`netlify.toml` + `deploy`) | 29.0 *(15.7 build)* | 1180.1 | 522.9 | 364.5 | **522.9** | **359.1** | https://five-nines-nstp-portal.netlify.app (`Photos/05-netlify-live-benchmark.png`) | Runs in `us-east-2`; new sites default to `owner-private` (401 until toggled Public in Dashboard); Functions v2 (`esbuild`) worked cleanly |
| **Microsoft Azure** | \$100 Student Credit | 6+ | _In Progress / See Notes_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | `rg-fivenines-nstp` (`uaenorth`) | Required manual `Microsoft.ContainerRegistry` provider registration; Azure for Students blocks remote ACR Tasks (`TasksOperationsNotAllowed`), requiring local Docker build + ACR push |

---

## 2. Rollback Verification (`v1.0` → `v1.1` → `v1.0`)

| Platform | Upgrade Method (`v1.0` → `v1.1`) | Rollback Command / Clicks | Rollback Time (s) | Verified `Version: v1.0` in `/api/health`? | Notes |
| --- | --- | --- | ---: | :---: | --- |
| **Vercel** | `vercel env add APP_VERSION production` (`v1.1`) + `vercel --prod` (16.3s) | `vercel rollback <v1-url> --yes` | **6.3** *(3s server)* | [x] | Instant alias switch back to `v1.0` |
| **Cloudflare Workers** | `wrangler deploy --var APP_VERSION:v1.1` (12.0s) | `wrangler rollback --yes` | **6.8** | [x] | Restored Worker version `35d2d7f9` to 100% traffic |
| **Netlify** | `netlify env:set APP_VERSION v1.1` + `netlify deploy --prod` | Dashboard → Deploys → Publish `v1.0` deploy | _Optional_ | [ ] | Atomic deploy restore (unlock Visitor Access first) |
| **Railway** | `railway up` with `APP_VERSION=v1.1` | Railway UI → Deployments → Rollback | _Optional_ | [ ] | 1-click container rollback in dashboard |

---

## 3. LocalStack (\$0 AWS S3 Lab)

Run `lstk start` (after `lstk login` if using LocalStack Pro image, or `docker run -d -p 4566:4566 localstack/localstack:3`), then `powershell -ExecutionPolicy Bypass -File .\scripts\localstack-test.ps1`.

| Check | Result | Time (ms) | Notes |
| --- | --- | ---: | --- |
| LocalStack Health (`localhost:4566`) | **PASS** | — | `localstack/localstack:3.8` Community Docker container, \$0 AWS cost |
| Create S3 Bucket (`five-nines-nstp-uploads`) | **PASS** | — | Dummy test credentials only (`AWS_ACCESS_KEY_ID=test`) |
| Upload 10 KB Mock File | **PASS** | **1136** | `s3://five-nines-nstp-uploads/uploads/nstp-hatch8-demo-10kb.txt` (zero PII) |
| Download & Byte-Count Verification | **PASS** | — | Verified exact `10240` bytes round-trip; visible in LocalStack Desktop |

---

## 4. Standalone Database Benchmark (`node scripts/db-benchmark.mjs`)

| Database Target | Status | 100 Inserts (ms) | Indexed Lookup (ms) | Notes |
| --- | --- | ---: | ---: | --- |
| **SQLite (Local File)** | **Measured** | **6.96** | **0.21** | Built-in `node:sqlite`, zero network hop |
| **PostgreSQL (Local Docker)** | _Optional_ | _TBD_ | _TBD_ | `docker run --name nstp-pg -e POSTGRES_PASSWORD=demo -p 5432:5432 -d postgres:16-alpine` |
| **Supabase Free (Cloud PG)** | _Optional_ | _TBD_ | _TBD_ | Set `SUPABASE_DB_URL` env var |

---

## 5. Screenshot Hygiene & Safety Checklist

Screenshots saved in `C:\Users\ANC\Documents\Me\NUST\COURSES\ICT\PROJECT\Photos\`:
- [x] `01-vercel-live-benchmark.png` (Vercel live app — 3× Ping + 10 KB Upload verified)
- [x] `02-railway-live-benchmark.png` (Railway Docker live app — 3× Ping + 10 KB Upload verified)
- [x] `03-figma-design-frame.png` (Figma Desktop design frame)
- [x] `04-cloudflare-live-benchmark.png` (Cloudflare Workers live app — 3× Ping + 10 KB Upload verified)

Before adding any dashboard screenshots to `PROJECT/Photos/`:
- [ ] Blur or crop personal email addresses, Cloudflare Account IDs, Azure Subscription IDs, and billing pages.
- [ ] Confirm Azure Resource Group is deleted after capturing metrics:
  ```powershell
  az group delete --name rg-fivenines-nstp --yes --no-wait
  ```
