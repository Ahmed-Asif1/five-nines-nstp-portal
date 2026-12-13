# AGENTS.md — Five Nines NSTP Startup Portal & Cloud Benchmark

## 1. Mission & Context
This repository (`five-nines-nstp-portal`, stored locally in `PROJECT/App`) is the hands-on demonstration and multi-platform benchmark for **Team Five Nines** (CS117 Applications of ICT, BSCS 16 AB, NUST SEECS, Fall 2026; Area 1 Lead & Group Leader: Muhammad Ahmed).

Instead of a bare "hello world" ping page, this is a lightweight, realistic prototype of our imagined **NSTP Islamabad startup web app** (**NSTP Pulse** — a simple client & operations portal for an NSTP Hatch 8 startup) combined with built-in cloud/latency diagnostics. It showcases all 5 project areas visually while staying tiny enough to deploy identically across every hosting option:
- **Area 1 — Cloud & Deployment (Ahmed):** Vercel, Cloudflare Workers, Netlify, Railway, Microsoft Azure (\$100 student credit), LocalStack (\$0 AWS lab), Docker, GitHub Actions.
- **Area 2 — Databases & Storage (Huraira):** Optional local/cloud DB benchmark script (`SQLite` vs. `PostgreSQL` via Docker vs. `Supabase Free`) + simulated file upload check.
- **Area 3 — Security & Login (Uzair):** Demo sign-in status pill & role-based view toggle (strictly mock/demo — zero real passwords or PII).
- **Area 4 — Networks & Devices (Waheed):** Live 3× round-trip latency meter from Islamabad/Pakistan + mobile-responsive layout + offline/retry banner simulation.
- **Area 5 — Web App & Team Tools (Sunny):** Clean Apple / Material 3 interface (backed by a Figma design frame) + public GitHub repo with CI checks.

## 2. Available Local Tooling
Prefer CLI-driven, repeatable workflows using the tools already installed:
- **Vercel CLI** (`vercel`)
- **Cloudflare Wrangler** (`wrangler`)
- **Netlify CLI** (`netlify` or `npx netlify-cli`)
- **LocalStack CLI** (`localstack`) + `awslocal` / `aws --endpoint-url=http://localhost:4566`
- **Docker** (container builds, Railway/Azure deploys, LocalStack, optional local PostgreSQL)
- **Azure CLI / Portal** (`az`, \$100 student credits)
- **Git / GitHub** (public repo `five-nines-nstp-portal` + GitHub Actions)

## 3. Core Engineering Rules
1. **Stay ultra-light and portable:** Core web app uses **Hono** with zero heavy build steps and zero mandatory external DB dependency so `GET /`, `GET /api/health`, `GET /api/records`, and `POST /api/echo` run identically on Edge (Cloudflare, Netlify), Serverless (Vercel), and Containers (Railway, Azure, Docker).
2. **Decouple the DB benchmark:** Keep the SQLite / PostgreSQL / Supabase timing script in `scripts/db-benchmark.mjs` as a standalone CLI benchmark so deploying the web app never breaks due to database credentials.
3. **Built-in rollback proof:** `APP_VERSION` starts at `v1.0`, gets bumped to `v1.1` for a second deployment, and is rolled back to `v1.0` to record real rollback steps and time.
4. **Visual polish:** Match the Five Nines deck's Apple + Google Material 3 aesthetic (`#F3F5F9` mist canvas, `#FFFFFF` rounded cards, `#4F46E5` indigo accent, `#14161F` obsidian text, `#15803D` emerald status pills). Make it mobile-friendly so screenshots look great on both laptop and phone viewports.
5. **Log everything:** Record timings, config step counts, Islamabad median latencies, rollback clicks, and free-tier catches in `benchmark-results.md`.

## 4. Ethics, Privacy & Cost Safety (Strict)
- **Public repo hygiene:** This repo is intended to be **public** (for instructor visibility + unlimited free GitHub Actions minutes). Never commit `.env`, API keys, tokens, emails, account IDs, or real personal data.
- **Mock data only:** All customer records and sign-in states in the demo UI must be clearly labelled fictional NSTP sample data.
- **Screenshot hygiene:** Remind the user to blur/crop emails, Cloudflare Account IDs, Azure Subscription IDs, and billing info before saving screenshots to `../Photos/`.
- **Azure credit safety:** Delete the Azure Resource Group immediately after capturing screenshots and latency numbers (`az group delete --name rg-fivenines-nstp --yes --no-wait`).

## 5. Definition of Done
- [ ] App runs locally (`npm run dev`), passes `scripts/smoke-test.mjs`, and runs in Docker.
- [ ] GitHub Actions CI (`.github/workflows/ci.yml`) is green on the public repo.
- [ ] Deployed and benchmarked on Vercel, Cloudflare Workers, Netlify, Railway, and Azure.
- [ ] Rollback (`v1.1` → `v1.0`) verified on at least Vercel and Cloudflare (or Netlify/Railway).
- [ ] LocalStack S3 upload lab (`scripts/localstack-test.ps1`) executed and captured.
- [ ] Optional DB benchmark (`scripts/db-benchmark.mjs`) run locally for SQLite / Postgres / Supabase.
- [ ] `benchmark-results.md` updated and screenshots saved in `C:\Users\ANC\Documents\Me\NUST\COURSES\ICT\PROJECT\Photos\`.
