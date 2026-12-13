export interface PortalRenderContext {
  platform: string;
  runtime: string;
  version: string;
  region: string;
  timestamp: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderPortalHtml(ctx: PortalRenderContext): string {
  const platform = escapeHtml(ctx.platform);
  const runtime = escapeHtml(ctx.runtime);
  const version = escapeHtml(ctx.version);
  const region = escapeHtml(ctx.region);
  const timestamp = escapeHtml(ctx.timestamp);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NSTP Pulse — Startup Operations Portal (${version})</title>
  <style>
    /* Hallmark: Apple / Material-3 minimalism — zero card-in-card nesting, sentence-case labels, hairline dividers */
    :root {
      --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", Roboto, sans-serif;
      --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif;

      --canvas: #F3F5F9;
      --surface: #FFFFFF;
      --surface-subtle: #F8FAFC;
      --ink: #14161F;
      --ink-secondary: #4B5563;
      --ink-muted: #6B7280;
      --accent: #4F46E5;
      --accent-hover: #4338CA;
      --accent-soft: #EEF2FF;
      --emerald: #15803D;
      --emerald-soft: #DCFCE7;
      --amber: #B45309;
      --amber-soft: #FEF3C7;
      --rose: #B91C1C;
      --rose-soft: #FEE2E2;
      --rule: #E5E7EB;
      --rule-strong: #D1D5DB;

      --radius-lg: 20px;
      --radius-md: 12px;
      --radius-pill: 9999px;
      --shadow-card: 0 1px 2px rgba(20, 22, 31, 0.03), 0 8px 24px rgba(20, 22, 31, 0.04);
      --ease: cubic-bezier(0.2, 0, 0, 1);
    }

    *, *::before, *::after { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      overflow-x: clip;
      font-family: var(--font-sans);
      background: var(--canvas);
      color: var(--ink);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    button:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    /* Top navigation */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: saturate(180%) blur(18px);
      border-bottom: 1px solid var(--rule);
    }

    .topbar-inner {
      max-width: 1140px;
      margin: 0 auto;
      padding: 13px 24px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-mark {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      background: var(--accent);
      color: var(--surface);
      display: grid;
      place-items: center;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 13px;
      letter-spacing: -0.02em;
    }

    .brand-title {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0;
    }

    .pill-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: var(--radius-pill);
      font-size: 12.5px;
      font-weight: 500;
      border: 1px solid var(--rule);
      background: var(--surface);
      color: var(--ink-secondary);
      white-space: nowrap;
    }

    .pill strong { color: var(--ink); font-weight: 600; }

    .pill-dark {
      background: var(--ink);
      border-color: var(--ink);
      color: var(--surface);
      font-weight: 600;
    }

    .pill-emerald {
      background: var(--emerald-soft);
      border-color: transparent;
      color: var(--emerald);
      font-weight: 600;
    }

    .pill-rose {
      background: var(--rose-soft);
      border-color: transparent;
      color: var(--rose);
      font-weight: 600;
    }

    .pill-btn {
      cursor: pointer;
      color: var(--ink);
      font-weight: 600;
      transition: background 140ms var(--ease), border-color 140ms var(--ease);
    }

    .pill-btn:hover {
      background: var(--surface-subtle);
      border-color: var(--rule-strong);
    }

    /* Offline alert strip */
    .offline-banner {
      display: none;
      background: var(--rose-soft);
      border-bottom: 1px solid var(--rule);
      color: var(--rose);
      padding: 10px 24px;
      font-size: 13.5px;
      font-weight: 600;
      text-align: center;
    }

    .offline-banner.visible {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    /* Main container */
    .container {
      max-width: 1140px;
      margin: 0 auto;
      padding: 32px 24px 56px;
    }

    .hero {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 28px;
    }

    .hero h1 {
      font-family: var(--font-display);
      margin: 0 0 6px;
      font-size: clamp(24px, 3vw, 30px);
      font-weight: 700;
      letter-spacing: -0.03em;
      line-height: 1.15;
      overflow-wrap: break-word;
      min-width: 0;
    }

    .hero p {
      margin: 0;
      color: var(--ink-secondary);
      font-size: 14.5px;
      max-width: 580px;
    }

    /* Calm summary bar (single flat strip with hairline dividers) */
    .summary-strip {
      background: var(--surface);
      border: 1px solid var(--rule);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-card);
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      margin-bottom: 22px;
      overflow: hidden;
    }

    .summary-cell {
      padding: 18px 22px;
      border-right: 1px solid var(--rule);
    }

    .summary-cell:last-child { border-right: none; }

    .summary-label {
      font-size: 12.5px;
      color: var(--ink-muted);
      margin-bottom: 4px;
    }

    .summary-value {
      font-family: var(--font-display);
      font-size: 19px;
      font-weight: 700;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
    }

    /* Main 2-column layout */
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1.38fr) minmax(0, 1fr);
      gap: 22px;
      align-items: start;
    }

    .stack {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--rule);
      border-radius: var(--radius-lg);
      padding: 24px 26px;
      box-shadow: var(--shadow-card);
    }

    .card-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }

    .card-title {
      font-family: var(--font-display);
      margin: 0;
      font-size: 16.5px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    .card-subtitle {
      margin: 3px 0 0;
      font-size: 13px;
      color: var(--ink-muted);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 9px 16px;
      border-radius: var(--radius-pill);
      border: 1px solid transparent;
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background 140ms var(--ease), border-color 140ms var(--ease), opacity 140ms var(--ease);
    }

    .btn:disabled { opacity: 0.55; cursor: not-allowed; }

    .btn-primary {
      background: var(--accent);
      color: var(--surface);
    }

    .btn-primary:hover:not(:disabled) { background: var(--accent-hover); }

    .btn-secondary {
      background: var(--surface);
      color: var(--ink);
      border-color: var(--rule-strong);
    }

    .btn-secondary:hover:not(:disabled) {
      background: var(--surface-subtle);
      border-color: var(--ink-muted);
    }

    /* Clean hairlined table */
    .table-wrap { overflow-x: auto; margin: 0 -4px; }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }

    th {
      text-align: left;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--ink-muted);
      padding: 8px 10px 10px;
      border-bottom: 1px solid var(--rule);
    }

    td {
      padding: 14px 10px;
      border-bottom: 1px solid var(--rule);
      vertical-align: middle;
    }

    tr:last-child td { border-bottom: none; }

    .invoice-id {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: block;
    }

    .client-name {
      font-weight: 600;
      color: var(--ink);
      display: block;
    }

    .client-meta {
      font-size: 12.5px;
      color: var(--ink-muted);
    }

    .amount {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      white-space: nowrap;
    }

    .status-badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }

    .status-paid { background: var(--emerald-soft); color: var(--emerald); }
    .status-pending { background: var(--amber-soft); color: var(--amber); }
    .status-review { background: var(--accent-soft); color: var(--accent); }

    /* Flat key-value list (zero card-in-card nesting) */
    .kv-list {
      border-top: 1px solid var(--rule);
      margin-bottom: 18px;
    }

    .kv-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 11px 0;
      border-bottom: 1px solid var(--rule);
      font-size: 13.5px;
    }

    .kv-key { color: var(--ink-muted); }

    .kv-val {
      font-weight: 600;
      color: var(--ink);
      text-align: right;
      font-variant-numeric: tabular-nums;
    }

    /* Flat 3-column stat strip inside card (no nested boxes) */
    .stat-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      border-top: 1px solid var(--rule);
      padding-top: 16px;
      margin-top: 16px;
      gap: 12px;
    }

    .stat-item span {
      display: block;
      font-size: 12px;
      color: var(--ink-muted);
      margin-bottom: 2px;
    }

    .stat-item strong {
      display: block;
      font-size: 16px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
    }

    .median-block {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid var(--rule);
    }

    .median-value {
      font-family: var(--font-display);
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--accent);
      font-variant-numeric: tabular-nums;
    }

    .actions-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .footer {
      max-width: 1140px;
      margin: 0 auto 36px;
      padding: 0 24px;
      font-size: 12.5px;
      color: var(--ink-muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
    }

    @media (max-width: 920px) {
      .summary-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-cell { border-bottom: 1px solid var(--rule); }
      .grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 540px) {
      .topbar-inner { padding: 12px 16px; }
      .container { padding: 20px 16px 40px; }
      .card { padding: 20px; }
      .summary-strip { grid-template-columns: 1fr; }
      .summary-cell { border-right: none; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">NP</div>
        <p class="brand-title">NSTP Pulse</p>
      </div>

      <div class="pill-group">
        <span class="pill" id="host-pill">Hosted on: <strong>${platform}</strong></span>
        <span class="pill pill-dark" id="version-pill">Version: ${version}</span>
        <button
          type="button"
          class="pill pill-btn"
          id="demo-role-btn"
          title="Switch between Demo Member and Demo Admin view (no real login)"
        >
          <span id="demo-role-label">Demo Mode (Startup Member)</span>
        </button>
      </div>
    </div>
  </header>

  <div class="offline-banner" id="offline-banner" role="alert">
    <span>Connection paused. Your workspace stays readable and refreshes once reconnected.</span>
    <button type="button" class="btn btn-secondary" id="retry-connection-btn" style="padding: 5px 12px; font-size: 12px;">
      Reconnect
    </button>
  </div>

  <main class="container">
    <section class="hero">
      <div>
        <h1>NSTP Islamabad Operations Portal</h1>
        <p>
          Sample startup workspace for client billing, upload speed checks, and live cloud response times.
        </p>
      </div>
      <span class="pill pill-emerald" id="network-pill">
        <span id="network-pill-text">Online</span>
      </span>
    </section>

    <section class="summary-strip" aria-label="Portal summary">
      <div class="summary-cell">
        <div class="summary-label">Active invoices</div>
        <div class="summary-value" id="kpi-count">4</div>
      </div>
      <div class="summary-cell">
        <div class="summary-label">Sample billed total</div>
        <div class="summary-value" id="kpi-total">PKR 682,500</div>
      </div>
      <div class="summary-cell">
        <div class="summary-label">Median response time</div>
        <div class="summary-value" id="kpi-speed">— ms</div>
      </div>
      <div class="summary-cell">
        <div class="summary-label">Active host</div>
        <div class="summary-value" style="font-size: 16px;" id="kpi-host">${platform}</div>
      </div>
    </section>

    <div class="grid">
      <div class="stack">
        <section class="card" aria-labelledby="records-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="records-heading">Recent Startup Records</h2>
              <p class="card-subtitle">Fictional NSTP Hatch 8 invoices with zero personal data</p>
            </div>
            <button type="button" class="btn btn-secondary" id="refresh-records-btn">Refresh</button>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Startup client</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody id="records-body">
                <tr>
                  <td colspan="4" style="color: var(--ink-muted); text-align: center; padding: 20px;">
                    Loading sample invoices…
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="card" aria-labelledby="upload-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="upload-heading">File Upload Speed Check</h2>
              <p class="card-subtitle">Sends a 10 KB sample file to measure upload time without storing anything</p>
            </div>
            <button type="button" class="btn btn-primary" id="upload-test-btn">Run 10 KB Upload Check</button>
          </div>

          <div class="stat-row">
            <div class="stat-item">
              <span>Sample size</span>
              <strong id="upload-size">10.00 KB</strong>
            </div>
            <div class="stat-item">
              <span>Upload time</span>
              <strong id="upload-rtt">—</strong>
            </div>
            <div class="stat-item">
              <span>Result</span>
              <strong id="upload-status">Ready</strong>
            </div>
          </div>
        </section>
      </div>

      <aside class="card" aria-labelledby="benchmark-heading">
        <div class="card-header">
          <div>
            <h2 class="card-title" id="benchmark-heading">Live Cloud &amp; Speed Check</h2>
            <p class="card-subtitle">Active host details and 3-ping speed test</p>
          </div>
        </div>

        <div class="kv-list">
          <div class="kv-row">
            <span class="kv-key">Hosted on</span>
            <span class="kv-val" id="diag-platform">${platform}</span>
          </div>
          <div class="kv-row">
            <span class="kv-key">Release</span>
            <span class="kv-val" id="diag-version">${version}</span>
          </div>
          <div class="kv-row">
            <span class="kv-key">Engine</span>
            <span class="kv-val" id="diag-runtime">${runtime}</span>
          </div>
          <div class="kv-row">
            <span class="kv-key">Server region</span>
            <span class="kv-val" id="diag-region">${region}</span>
          </div>
          <div class="kv-row">
            <span class="kv-key">Server time (UTC)</span>
            <span class="kv-val" id="diag-timestamp">${timestamp}</span>
          </div>
        </div>

        <div class="actions-row">
          <button type="button" class="btn btn-primary" id="ping-test-btn">Run 3× Ping Test</button>
          <button type="button" class="btn btn-secondary" id="simulate-offline-btn">Preview Offline</button>
        </div>

        <div class="stat-row">
          <div class="stat-item">
            <span>Ping 1</span>
            <strong id="ping-1">—</strong>
          </div>
          <div class="stat-item">
            <span>Ping 2</span>
            <strong id="ping-2">—</strong>
          </div>
          <div class="stat-item">
            <span>Ping 3</span>
            <strong id="ping-3">—</strong>
          </div>
        </div>

        <div class="median-block">
          <div>
            <div style="font-size: 13px; font-weight: 600; color: var(--ink-secondary);">Median response time</div>
            <div style="font-size: 12px; color: var(--ink-muted);" id="ping-note">Run the 3× test to measure</div>
          </div>
          <div class="median-value" id="ping-median">— ms</div>
        </div>
      </aside>
    </div>
  </main>

  <footer class="footer">
    <span>Team Five Nines (CS117, NUST SEECS, Fall 2026)</span>
    <span>Demo Mode with fictional NSTP sample data only</span>
  </footer>

  <script>
    (function () {
      let currentRole = 'member';
      let simulatedOffline = false;

      const recordsBody = document.getElementById('records-body');
      const refreshBtn = document.getElementById('refresh-records-btn');
      const roleBtn = document.getElementById('demo-role-btn');
      const roleLabel = document.getElementById('demo-role-label');
      const pingBtn = document.getElementById('ping-test-btn');
      const uploadBtn = document.getElementById('upload-test-btn');
      const simOfflineBtn = document.getElementById('simulate-offline-btn');
      const retryBtn = document.getElementById('retry-connection-btn');
      const offlineBanner = document.getElementById('offline-banner');
      const networkPill = document.getElementById('network-pill');
      const networkPillText = document.getElementById('network-pill-text');

      function updateNetworkUI() {
        const isOnline = navigator.onLine && !simulatedOffline;
        if (isOnline) {
          offlineBanner.classList.remove('visible');
          networkPill.className = 'pill pill-emerald';
          networkPillText.textContent = 'Online';
          simOfflineBtn.textContent = 'Preview Offline';
        } else {
          offlineBanner.classList.add('visible');
          networkPill.className = 'pill pill-rose';
          networkPillText.textContent = simulatedOffline ? 'Offline preview' : 'Offline';
          simOfflineBtn.textContent = 'Back Online';
        }
      }

      function formatPkr(amount) {
        return 'PKR ' + Number(amount).toLocaleString('en-PK');
      }

      function statusClass(status) {
        if (status === 'Paid') return 'status-badge status-paid';
        if (status === 'Pending') return 'status-badge status-pending';
        return 'status-badge status-review';
      }

      async function loadRecords() {
        try {
          const res = await fetch('/api/records?role=' + encodeURIComponent(currentRole), {
            cache: 'no-store'
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const data = await res.json();
          recordsBody.innerHTML = '';
          let total = 0;
          data.records.forEach(function (rec) {
            total += Number(rec.amountPkr || 0);
            const tr = document.createElement('tr');
            const roleTag = rec.visibility === 'admin' && currentRole === 'admin'
              ? ' (Admin view)'
              : '';
            tr.innerHTML =
              '<td><span class="invoice-id">' + rec.id + '</span><span class="client-meta">' + rec.updatedAt + '</span></td>' +
              '<td><span class="client-name">' + rec.client + '</span><span class="client-meta">' + rec.project + ' — ' + rec.location + roleTag + '</span></td>' +
              '<td class="amount">' + formatPkr(rec.amountPkr) + '</td>' +
              '<td><span class="' + statusClass(rec.status) + '">' + rec.status + '</span></td>';
            recordsBody.appendChild(tr);
          });
          document.getElementById('kpi-count').textContent = String(data.records.length);
          document.getElementById('kpi-total').textContent = formatPkr(total);
        } catch (err) {
          recordsBody.innerHTML =
            '<tr><td colspan="4" style="color: var(--rose); text-align: center; padding: 18px;">Unable to load invoices. Check your connection and try again.</td></tr>';
        }
      }

      async function runPingTest() {
        pingBtn.disabled = true;
        pingBtn.textContent = 'Measuring (3×)…';
        const pings = [];
        try {
          for (let i = 0; i < 3; i++) {
            const t0 = performance.now();
            const res = await fetch('/api/health?t=' + Date.now() + '-' + i, { cache: 'no-store' });
            const payload = await res.json();
            const elapsed = Math.round((performance.now() - t0) * 10) / 10;
            pings.push(elapsed);
            document.getElementById('ping-' + (i + 1)).textContent = elapsed.toFixed(1) + ' ms';
            if (payload.timestamp) document.getElementById('diag-timestamp').textContent = payload.timestamp;
            if (payload.platform) {
              document.getElementById('diag-platform').textContent = payload.platform;
              document.getElementById('kpi-host').textContent = payload.platform;
            }
            if (payload.version) document.getElementById('diag-version').textContent = payload.version;
          }
          const sorted = pings.slice().sort(function (a, b) { return a - b; });
          const median = sorted[1];
          document.getElementById('ping-median').textContent = median.toFixed(1) + ' ms';
          document.getElementById('kpi-speed').textContent = median.toFixed(1) + ' ms';
          document.getElementById('ping-note').textContent =
            'Measured at ' + new Date().toLocaleTimeString();
        } catch (err) {
          document.getElementById('ping-note').textContent = 'Speed check failed — check connection.';
        } finally {
          pingBtn.disabled = false;
          pingBtn.textContent = 'Run 3× Ping Test';
        }
      }

      async function runUploadCheck() {
        uploadBtn.disabled = true;
        uploadBtn.textContent = 'Testing 10 KB…';
        document.getElementById('upload-status').textContent = 'Sending…';
        try {
          const base = JSON.stringify({
            filename: 'nstp-hatch8-demo-10kb.txt',
            payload: ''
          });
          const padLen = Math.max(0, 10240 - base.length);
          const body = JSON.stringify({
            filename: 'nstp-hatch8-demo-10kb.txt',
            payload: 'N'.repeat(padLen)
          });

          const t0 = performance.now();
          const res = await fetch('/api/echo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: body
          });
          const data = await res.json();
          const elapsed = Math.round((performance.now() - t0) * 10) / 10;

          document.getElementById('upload-size').textContent = Number(data.kilobytes).toFixed(2) + ' KB';
          document.getElementById('upload-rtt').textContent = elapsed.toFixed(1) + ' ms';
          document.getElementById('upload-status').textContent = 'Verified';
        } catch (err) {
          document.getElementById('upload-status').textContent = 'Failed';
          document.getElementById('upload-rtt').textContent = 'Error';
        } finally {
          uploadBtn.disabled = false;
          uploadBtn.textContent = 'Run 10 KB Upload Check';
        }
      }

      roleBtn.addEventListener('click', function () {
        currentRole = currentRole === 'member' ? 'admin' : 'member';
        roleLabel.textContent =
          currentRole === 'member' ? 'Demo Mode (Startup Member)' : 'Demo Mode (Startup Admin)';
        loadRecords();
      });

      refreshBtn.addEventListener('click', loadRecords);
      pingBtn.addEventListener('click', runPingTest);
      uploadBtn.addEventListener('click', runUploadCheck);

      simOfflineBtn.addEventListener('click', function () {
        simulatedOffline = !simulatedOffline;
        updateNetworkUI();
      });

      retryBtn.addEventListener('click', function () {
        simulatedOffline = false;
        updateNetworkUI();
        loadRecords();
      });

      window.addEventListener('online', updateNetworkUI);
      window.addEventListener('offline', updateNetworkUI);

      updateNetworkUI();
      loadRecords();
    })();
  </script>
</body>
</html>`;
}
