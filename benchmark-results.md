# Benchmark Results — NSTP Pulse (`five-nines-nstp-portal`)

**Team:** Team Five Nines (CS117 Applications of ICT, BSCS 16 AB, NUST SEECS — Fall 2026)  
**Test Location:** Islamabad, Pakistan  
**App Version Baseline:** `v1.0` → `v1.1` → rollback to `v1.0`

---

## 1. Multi-Platform Deployment & Latency Benchmark

| Platform | Tier / Cost | Config Steps | Deploy Time (s) | Ping 1 (ms) | Ping 2 (ms) | Ping 3 (ms) | Median RTT (ms) | 10 KB Upload RTT (ms) | Live URL (or Screenshot Ref) | Free-Tier Catches / Notes |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| **Local Node.js** | \$0 (Local) | 1 | — | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | `http://localhost:3000` | Baseline (0 ms network hop) |
| **Vercel Serverless** | Hobby (\$0) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Non-commercial Hobby tier; instant preview URLs |
| **Cloudflare Workers** | Free (\$0) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | 100k req/day free; global edge PoP near PK |
| **Netlify Edge** | Free (\$0) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Deno Edge Functions; 100 GB bandwidth/mo |
| **Railway (Docker)** | Trial (\$5 credit) | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Dockerfile deploy; watch trial credit meter |
| **Microsoft Azure** | \$100 Student Credit | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | Delete `rg-fivenines-nstp` right after test! |

---

## 2. Rollback Verification (`v1.0` → `v1.1` → `v1.0`)

| Platform | Upgrade Method (`v1.0` → `v1.1`) | Rollback Command / Clicks | Rollback Time (s) | Verified `Version: v1.0` in `/api/health`? | Notes |
| --- | --- | --- | ---: | :---: | --- |
| **Vercel** | `vercel --prod` with `APP_VERSION=v1.1` | `vercel rollback` | _TBD_ | [ ] | Instant alias switch |
| **Cloudflare Workers** | `wrangler deploy --var APP_VERSION:v1.1` | `wrangler rollback` | _TBD_ | [ ] | Restores previous Worker version |
| **Netlify** | `netlify deploy --prod` with `APP_VERSION=v1.1` | Netlify UI → Deploys → Publish deploy (or CLI) | _TBD_ | [ ] | Atomic deploy restore |
| **Railway** | Push/redeploy `v1.1` | Railway UI → Deployments → Rollback | _TBD_ | [ ] | Optional container rollback |

---

## 3. LocalStack (\$0 AWS S3 Lab)

Run `powershell -ExecutionPolicy Bypass -File .\scripts\localstack-test.ps1` after `localstack start -d`.

| Check | Result | Time (ms) | Notes |
| --- | --- | ---: | --- |
| LocalStack Health (`localhost:4566`) | _TBD_ | — | Docker container, \$0 AWS cost |
| Create S3 Bucket (`five-nines-nstp-uploads`) | _TBD_ | — | Dummy test credentials only |
| Upload 10 KB Mock File | _TBD_ | _TBD_ | Zero real PII |
| Download & Byte-Count Verification | _TBD_ | — | Expected `10240` bytes |

---

## 4. Standalone Database Benchmark (`node scripts/db-benchmark.mjs`)

| Database Target | Status | 100 Inserts (ms) | Indexed Lookup (ms) | Notes |
| --- | --- | ---: | ---: | --- |
| **SQLite (Local File)** | Measured | 6.96 | 0.21 | Built-in `node:sqlite`, zero network hop |
| **PostgreSQL (Local Docker)** | _TBD_ | _TBD_ | _TBD_ | `postgres:16-alpine` container |
| **Supabase Free (Cloud PG)** | _TBD_ | _TBD_ | _TBD_ | Set `SUPABASE_DB_URL` env var |

---

## 5. Screenshot Hygiene & Safety Checklist

Before saving screenshots to `C:\Users\ANC\Documents\Me\NUST\COURSES\ICT\PROJECT\Photos\`:
- [ ] Blur or crop personal email addresses, Cloudflare Account IDs, Azure Subscription IDs, and billing pages.
- [ ] Confirm `Hosted on:` and `Version:` pills are clearly visible in both desktop and mobile screenshots.
- [ ] Confirm Azure Resource Group is deleted after capturing metrics:
  ```powershell
  az group delete --name rg-fivenines-nstp --yes --no-wait
  ```
