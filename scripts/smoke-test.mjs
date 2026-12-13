#!/usr/bin/env node
import assert from 'node:assert/strict';

const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:3000').replace(/\/+$/, '');

async function run() {
  console.log(`\n[Smoke Test] Target: ${BASE_URL}`);

  // 1. GET /
  const tHome = performance.now();
  const homeRes = await fetch(`${BASE_URL}/`, { cache: 'no-store' });
  const homeMs = (performance.now() - tHome).toFixed(1);
  assert.equal(homeRes.status, 200, `GET / expected 200, got ${homeRes.status}`);
  const html = await homeRes.text();
  assert.ok(html.includes('NSTP Pulse'), 'GET / response missing "NSTP Pulse"');
  assert.ok(html.includes('Run 3× Ping Test'), 'GET / response missing Ping Test button');
  assert.ok(html.includes('Demo Mode'), 'GET / response missing Demo Mode pill');
  console.log(`  ✓ GET /              -> 200 OK (${homeMs} ms)`);

  // 2. GET /api/health
  const tHealth = performance.now();
  const healthRes = await fetch(`${BASE_URL}/api/health`, { cache: 'no-store' });
  const healthMs = (performance.now() - tHealth).toFixed(1);
  assert.equal(healthRes.status, 200, `GET /api/health expected 200, got ${healthRes.status}`);
  const health = await healthRes.json();
  assert.equal(health.status, 'ok', 'GET /api/health status should be "ok"');
  assert.ok(health.platform, 'GET /api/health missing platform');
  assert.ok(health.version, 'GET /api/health missing version');
  assert.ok(health.timestamp, 'GET /api/health missing timestamp');
  console.log(
    `  ✓ GET /api/health    -> 200 OK (${healthMs} ms) [${health.platform} | ${health.version}]`,
  );

  // 3. GET /api/records
  const tRecs = performance.now();
  const recsRes = await fetch(`${BASE_URL}/api/records`, { cache: 'no-store' });
  const recsMs = (performance.now() - tRecs).toFixed(1);
  assert.equal(recsRes.status, 200, `GET /api/records expected 200, got ${recsRes.status}`);
  const recs = await recsRes.json();
  assert.equal(recs.demo, true, 'GET /api/records demo flag must be true');
  assert.ok(Array.isArray(recs.records) && recs.records.length === 4, 'Expected 4 fictional NSTP records');
  console.log(`  ✓ GET /api/records   -> 200 OK (${recsMs} ms) [${recs.records.length} fictional records]`);

  // 4. POST /api/echo (10 KB payload)
  const baseJson = JSON.stringify({ filename: 'smoke-test-10kb.txt', payload: '' });
  const padLen = Math.max(0, 10240 - baseJson.length);
  const uploadBody = JSON.stringify({
    filename: 'smoke-test-10kb.txt',
    payload: 'A'.repeat(padLen),
  });

  const tEcho = performance.now();
  const echoRes = await fetch(`${BASE_URL}/api/echo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: uploadBody,
  });
  const echoMs = (performance.now() - tEcho).toFixed(1);
  assert.equal(echoRes.status, 200, `POST /api/echo expected 200, got ${echoRes.status}`);
  const echo = await echoRes.json();
  assert.equal(echo.status, 'received', 'POST /api/echo status should be "received"');
  assert.equal(echo.bytesReceived, Buffer.byteLength(uploadBody, 'utf8'), 'Byte count mismatch');
  console.log(
    `  ✓ POST /api/echo     -> 200 OK (${echoMs} ms) [${echo.kilobytes} KB verified]`,
  );

  console.log('\n[Smoke Test] ALL CHECKS PASSED ✓\n');
}

run().catch((err) => {
  console.error('\n[Smoke Test] FAILED:', err.message || err);
  process.exit(1);
});
