#!/usr/bin/env node
/**
 * Standalone Database Benchmark — Team Five Nines (Area 2: Databases & Storage)
 * Completely decoupled from the Hono web app so hosting deploys remain stateless.
 *
 * Benchmarks 100 inserts + 1 indexed lookup across:
 *   1. SQLite (Local file via Node 22+ built-in node:sqlite)
 *   2. PostgreSQL (Local Docker container — optional, auto-detected via LOCAL_PG_URL or localhost:5432)
 *   3. Supabase Free (Managed cloud Postgres — optional, set SUPABASE_DB_URL env var)
 *
 * Usage:
 *   node scripts/db-benchmark.mjs
 *
 * Optional Docker Postgres:
 *   docker run --name nstp-pg -e POSTGRES_PASSWORD=demo -p 5432:5432 -d postgres:16-alpine
 *
 * Optional Supabase Free:
 *   $env:SUPABASE_DB_URL="postgresql://postgres:<PASS>@<HOST>:5432/postgres"
 *   node scripts/db-benchmark.mjs
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROW_COUNT = 100;
const TARGET_CODE = 'INV-BENCH-050';

function generateRows() {
  return Array.from({ length: ROW_COUNT }, (_, i) => {
    const num = String(i + 1).padStart(3, '0');
    return {
      code: `INV-BENCH-${num}`,
      client: `NSTP Demo Startup #${num}`,
      amount: 50000 + i * 1250,
      status: i % 3 === 0 ? 'Paid' : i % 3 === 1 ? 'Pending' : 'In Review',
    };
  });
}

async function benchSqlite(rows) {
  const { DatabaseSync } = await import('node:sqlite');
  const dbPath = path.join(os.tmpdir(), `five-nines-bench-${Date.now()}.sqlite`);
  const db = new DatabaseSync(dbPath);

  try {
    db.exec(`
      CREATE TABLE invoices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_code TEXT NOT NULL,
        client_name TEXT NOT NULL,
        amount_pkr INTEGER NOT NULL,
        status TEXT NOT NULL
      );
      CREATE INDEX idx_invoices_code ON invoices(invoice_code);
    `);

    const insertStmt = db.prepare(
      'INSERT INTO invoices (invoice_code, client_name, amount_pkr, status) VALUES (?, ?, ?, ?)',
    );

    const tInsert0 = performance.now();
    db.exec('BEGIN');
    for (const r of rows) {
      insertStmt.run(r.code, r.client, r.amount, r.status);
    }
    db.exec('COMMIT');
    const insertMs = performance.now() - tInsert0;

    const lookupStmt = db.prepare('SELECT * FROM invoices WHERE invoice_code = ?');
    const tLookup0 = performance.now();
    const found = lookupStmt.get(TARGET_CODE);
    const lookupMs = performance.now() - tLookup0;

    if (!found) throw new Error('Indexed lookup did not return expected row');

    return {
      target: 'SQLite (Local File)',
      status: 'Measured',
      insertMs: insertMs.toFixed(2),
      lookupMs: lookupMs.toFixed(2),
      notes: 'Built-in node:sqlite, zero network hop',
    };
  } finally {
    db.close();
    if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);
  }
}

async function benchPostgres(label, connectionString, sslConfig) {
  let pg;
  try {
    pg = await import('pg');
  } catch {
    return {
      target: label,
      status: 'Skipped',
      insertMs: '—',
      lookupMs: '—',
      notes: 'Install devDependency "pg" (npm install) to run Postgres benchmarks',
    };
  }

  const Client = pg.Client || pg.default?.Client;
  const client = new Client({
    connectionString,
    connectionTimeoutMillis: 4000,
    ...(sslConfig ? { ssl: sslConfig } : {}),
  });

  try {
    await client.connect();
  } catch (err) {
    return {
      target: label,
      status: 'Not Configured / Offline',
      insertMs: '—',
      lookupMs: '—',
      notes: err.code === 'ECONNREFUSED' ? 'Container not running on localhost:5432' : String(err.message),
    };
  }

  const tableName = `nstp_bench_${Date.now()}`;
  const rows = generateRows();

  try {
    await client.query(`
      CREATE TEMP TABLE ${tableName} (
        id SERIAL PRIMARY KEY,
        invoice_code TEXT NOT NULL,
        client_name TEXT NOT NULL,
        amount_pkr INTEGER NOT NULL,
        status TEXT NOT NULL
      );
      CREATE INDEX idx_${tableName}_code ON ${tableName}(invoice_code);
    `);

    const tInsert0 = performance.now();
    await client.query('BEGIN');
    for (const r of rows) {
      await client.query(
        `INSERT INTO ${tableName} (invoice_code, client_name, amount_pkr, status) VALUES ($1, $2, $3, $4)`,
        [r.code, r.client, r.amount, r.status],
      );
    }
    await client.query('COMMIT');
    const insertMs = performance.now() - tInsert0;

    const tLookup0 = performance.now();
    const res = await client.query(
      `SELECT * FROM ${tableName} WHERE invoice_code = $1`,
      [TARGET_CODE],
    );
    const lookupMs = performance.now() - tLookup0;

    if (res.rowCount !== 1) throw new Error('Indexed lookup did not return expected row');

    return {
      target: label,
      status: 'Measured',
      insertMs: insertMs.toFixed(2),
      lookupMs: lookupMs.toFixed(2),
      notes: '100 rows in transaction + B-tree index lookup',
    };
  } finally {
    await client.end().catch(() => {});
  }
}

async function main() {
  console.log('\n=== Team Five Nines · Standalone Database Benchmark (100 Inserts + Indexed Lookup) ===\n');
  const rows = generateRows();
  const results = [];

  // 1. Local SQLite (always runs)
  results.push(await benchSqlite(rows));

  // 2. Local Docker PostgreSQL (optional)
  const localPgUrl = process.env.LOCAL_PG_URL || 'postgresql://postgres:demo@127.0.0.1:5432/postgres';
  results.push(await benchPostgres('PostgreSQL (Local Docker)', localPgUrl, false));

  // 3. Supabase Free (optional, via SUPABASE_DB_URL)
  if (process.env.SUPABASE_DB_URL) {
    results.push(
      await benchPostgres('Supabase Free (Cloud PG)', process.env.SUPABASE_DB_URL, {
        rejectUnauthorized: false,
      }),
    );
  } else {
    results.push({
      target: 'Supabase Free (Cloud PG)',
      status: 'Skipped',
      insertMs: '—',
      lookupMs: '—',
      notes: 'Set SUPABASE_DB_URL env var to benchmark cloud Postgres from Islamabad',
    });
  }

  console.log('| Database Target | Status | 100 Inserts (ms) | Indexed Lookup (ms) | Notes |');
  console.log('| --- | --- | ---: | ---: | --- |');
  for (const r of results) {
    console.log(`| ${r.target} | ${r.status} | ${r.insertMs} | ${r.lookupMs} | ${r.notes} |`);
  }
  console.log('');
}

main().catch((err) => {
  console.error('[DB Benchmark] Error:', err);
  process.exit(1);
});
