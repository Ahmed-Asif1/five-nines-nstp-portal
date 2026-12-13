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
  <title>NSTP Pulse · Five Nines Startup Portal (${version})</title>
  <style>
    :root {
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
      --border: #E5E7EB;
      --radius-lg: 20px;
      --radius-md: 14px;
      --radius-pill: 9999px;
      --shadow-sm: 0 1px 2px rgba(20, 22, 31, 0.04);
      --shadow-md: 0 8px 24px rgba(20, 22, 31, 0.06);
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif;
      background: var(--canvas);
      color: var(--ink);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
    }

    .topbar-inner {
      max-width: 1180px;
      margin: 0 auto;
      padding: 14px 20px;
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

    .brand-icon {
      width: 36px;
      height: 36px;
      border-radius: 11px;
      background: var(--accent);
      color: #FFFFFF;
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 15px;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.28);
    }

    .brand-title {
      font-size: 17px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0;
    }

    .brand-sub {
      font-size: 12px;
      color: var(--ink-muted);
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
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      font-size: 12px;
      font-weight: 600;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      white-space: nowrap;
    }

    .pill-indigo {
      background: var(--accent-soft);
      border-color: #C7D2FE;
      color: var(--accent);
    }

    .pill-emerald {
      background: var(--emerald-soft);
      border-color: #BBF7D0;
      color: var(--emerald);
    }

    .pill-amber {
      background: var(--amber-soft);
      border-color: #FDE68A;
      color: var(--amber);
    }

    .pill-rose {
      background: var(--rose-soft);
      border-color: #FECACA;
      color: var(--rose);
    }

    .pill-dark {
      background: var(--ink);
      border-color: var(--ink);
      color: #FFFFFF;
    }

    .pill-btn {
      cursor: pointer;
      transition: transform 0.12s ease, background 0.15s ease;
    }

    .pill-btn:hover {
      transform: translateY(-1px);
      background: var(--surface-subtle);
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: currentColor;
      display: inline-block;
    }

    .offline-banner {
      display: none;
      background: #FEF2F2;
      border-bottom: 1px solid #FECACA;
      color: var(--rose);
      padding: 10px 20px;
      font-size: 13px;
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

    .container {
      max-width: 1180px;
      margin: 0 auto;
      padding: 24px 20px 44px;
    }

    .hero {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 22px;
    }

    .hero h1 {
      margin: 0 0 4px;
      font-size: clamp(22px, 3vw, 28px);
      font-weight: 700;
      letter-spacing: -0.025em;
    }

    .hero p {
      margin: 0;
      color: var(--ink-secondary);
      font-size: 14px;
      max-width: 660px;
    }

    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }

    .stack {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 22px;
      box-shadow: var(--shadow-md);
    }

    .card-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 16px;
    }

    .card-title {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.015em;
    }

    .card-subtitle {
      margin: 2px 0 0;
      font-size: 12.5px;
      color: var(--ink-muted);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: var(--radius-md);
      border: none;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.12s ease, opacity 0.15s ease;
    }

    .btn:active { transform: scale(0.98); }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }

    .btn-primary {
      background: var(--accent);
      color: #FFFFFF;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.24);
    }

    .btn-primary:hover:not(:disabled) { background: var(--accent-hover); }

    .btn-secondary {
      background: var(--surface-subtle);
      color: var(--ink);
      border: 1px solid var(--border);
    }

    .btn-secondary:hover:not(:disabled) { background: #EEF2F6; }

    .table-wrap {
      overflow-x: auto;
      margin: 0 -4px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13.5px;
    }

    th {
      text-align: left;
      font-size: 11.5px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ink-muted);
      padding: 8px 10px;
      border-bottom: 1px solid var(--border);
    }

    td {
      padding: 12px 10px;
      border-bottom: 1px solid #F1F5F9;
      vertical-align: middle;
    }

    tr:last-child td { border-bottom: none; }

    .client-name {
      font-weight: 600;
      color: var(--ink);
      display: block;
    }

    .client-meta {
      font-size: 12px;
      color: var(--ink-muted);
    }

    .amount {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      white-space: nowrap;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
      font-size: 11.5px;
      font-weight: 600;
      white-space: nowrap;
    }

    .status-paid { background: var(--emerald-soft); color: var(--emerald); }
    .status-pending { background: var(--amber-soft); color: var(--amber); }
    .status-review { background: var(--accent-soft); color: var(--accent); }

    .diag-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 16px;
    }

    .diag-item {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 12px;
    }

    .diag-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ink-muted);
      margin-bottom: 4px;
    }

    .diag-value {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ink);
      word-break: break-word;
    }

    .metric-box {
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px;
      margin-top: 14px;
    }

    .ping-rows {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      margin-bottom: 12px;
    }

    .ping-chip {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px;
      text-align: center;
    }

    .ping-chip span {
      display: block;
      font-size: 11px;
      color: var(--ink-muted);
      font-weight: 600;
    }

    .ping-chip strong {
      display: block;
      margin-top: 2px;
      font-size: 15px;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
    }

    .median-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 10px;
      border-top: 1px solid var(--border);
    }

    .median-value {
      font-size: 20px;
      font-weight: 700;
      color: var(--accent);
      font-variant-numeric: tabular-nums;
    }

    .upload-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      margin-top: 14px;
    }

    .actions-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .footer {
      max-width: 1180px;
      margin: 8px auto 28px;
      padding: 0 20px;
      font-size: 12px;
      color: var(--ink-muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
    }

    @media (max-width: 900px) {
      .grid {
        grid-template-columns: 1fr;
      }
      .topbar-inner {
        padding: 12px 16px;
      }
      .container {
        padding: 18px 16px 36px;
      }
    }

    @media (max-width: 520px) {
      .diag-grid,
      .ping-rows,
      .upload-stats {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <div class="brand-icon" aria-hidden="true">NP</div>
        <div>
          <p class="brand-title">NSTP Pulse</p>
          <p class="brand-sub">Hatch 8 Startup Portal · Team Five Nines</p>
        </div>
        <span class="pill pill-indigo">99.999% Target</span>
      </div>

      <div class="pill-group">
        <span class="pill" id="host-pill">Hosted on: <strong>${platform}</strong></span>
        <span class="pill pill-dark" id="version-pill">Version: ${version}</span>
        <button
          type="button"
          class="pill pill-btn"
          id="demo-role-btn"
          title="Mock role switch for Area 3 demo — no real authentication or PII"
        >
          <span class="dot" style="color: var(--emerald);"></span>
          <span id="demo-role-label">Demo Mode · Startup Member</span>
        </button>
      </div>
    </div>
  </header>

  <div class="offline-banner" id="offline-banner" role="alert">
    <span>Network offline or weak connection detected. Portal requests will retry automatically once reconnected.</span>
    <button type="button" class="btn btn-secondary" id="retry-connection-btn" style="padding: 5px 12px; font-size: 12px;">
      Retry Now
    </button>
  </div>

  <main class="container">
    <section class="hero">
      <div>
        <h1>NSTP Islamabad Operations &amp; Cloud Benchmark</h1>
        <p>
          Lightweight multi-cloud prototype for an NSTP Hatch 8 startup. Demonstrates structured records,
          simulated file upload throughput, mock role state, and live round-trip latency across hosting platforms.
        </p>
      </div>
      <span class="pill pill-emerald" id="network-pill">
        <span class="dot"></span>
        <span id="network-pill-text">Online · Connected</span>
      </span>
    </section>

    <div class="grid">
      <div class="stack">
        <!-- Area 2: Recent Startup Records -->
        <section class="card" aria-labelledby="records-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="records-heading">Recent Startup Records</h2>
              <p class="card-subtitle">Loaded from <code>GET /api/records</code> · Fictional NSTP sample data (no real PII)</p>
            </div>
            <button type="button" class="btn btn-secondary" id="refresh-records-btn">Refresh</button>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>NSTP Client</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody id="records-body">
                <tr>
                  <td colspan="4" style="color: var(--ink-muted); text-align: center; padding: 20px;">
                    Loading sample NSTP records…
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Area 2: Simulated File Upload Check -->
        <section class="card" aria-labelledby="upload-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="upload-heading">Simulated File Upload Check</h2>
              <p class="card-subtitle">Sends a 10 KB mock document payload to <code>POST /api/echo</code> (stateless, zero files stored)</p>
            </div>
            <button type="button" class="btn btn-primary" id="upload-test-btn">Run 10 KB Upload Check</button>
          </div>

          <div class="upload-stats">
            <div class="ping-chip">
              <span>Payload Size</span>
              <strong id="upload-size">10.00 KB</strong>
            </div>
            <div class="ping-chip">
              <span>Upload RTT</span>
              <strong id="upload-rtt">—</strong>
            </div>
            <div class="ping-chip">
              <span>Server Status</span>
              <strong id="upload-status">Ready</strong>
            </div>
          </div>
        </section>
      </div>

      <!-- Area 1 & Area 4: Live Cloud & Network Benchmark -->
      <aside class="card" aria-labelledby="benchmark-heading">
        <div class="card-header">
          <div>
            <h2 class="card-title" id="benchmark-heading">Live Cloud &amp; Network Benchmark</h2>
            <p class="card-subtitle">Real-time <code>GET /api/health</code> telemetry &amp; Islamabad RTT meter</p>
          </div>
        </div>

        <div class="diag-grid">
          <div class="diag-item">
            <div class="diag-label">Platform</div>
            <div class="diag-value" id="diag-platform">${platform}</div>
          </div>
          <div class="diag-item">
            <div class="diag-label">Version</div>
            <div class="diag-value" id="diag-version">${version}</div>
          </div>
          <div class="diag-item">
            <div class="diag-label">Runtime</div>
            <div class="diag-value" id="diag-runtime">${runtime}</div>
          </div>
          <div class="diag-item">
            <div class="diag-label">Region</div>
            <div class="diag-value" id="diag-region">${region}</div>
          </div>
        </div>

        <div class="diag-item" style="margin-bottom: 16px;">
          <div class="diag-label">Server Timestamp (UTC)</div>
          <div class="diag-value" id="diag-timestamp" style="font-variant-numeric: tabular-nums;">${timestamp}</div>
        </div>

        <div class="actions-row">
          <button type="button" class="btn btn-primary" id="ping-test-btn">Run 3× Ping Test</button>
          <button type="button" class="btn btn-secondary" id="simulate-offline-btn">Simulate Offline</button>
        </div>

        <div class="metric-box">
          <div class="ping-rows">
            <div class="ping-chip">
              <span>Ping 1</span>
              <strong id="ping-1">—</strong>
            </div>
            <div class="ping-chip">
              <span>Ping 2</span>
              <strong id="ping-2">—</strong>
            </div>
            <div class="ping-chip">
              <span>Ping 3</span>
              <strong id="ping-3">—</strong>
            </div>
          </div>
          <div class="median-row">
            <div>
              <div style="font-size: 12px; font-weight: 600; color: var(--ink-secondary);">Median Round-Trip Latency</div>
              <div style="font-size: 11.5px; color: var(--ink-muted);" id="ping-note">Click "Run 3× Ping Test" to measure</div>
            </div>
            <div class="median-value" id="ping-median">— ms</div>
          </div>
        </div>
      </aside>
    </div>
  </main>

  <footer class="footer">
    <span>Team Five Nines · CS117 Applications of ICT · NUST SEECS (Fall 2026)</span>
    <span>Demo Mode · Fictional NSTP sample records only · Zero real credentials or PII</span>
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
          networkPillText.textContent = 'Online · Connected';
          simOfflineBtn.textContent = 'Simulate Offline';
        } else {
          offlineBanner.classList.add('visible');
          networkPill.className = 'pill pill-rose';
          networkPillText.textContent = simulatedOffline ? 'Offline · Simulated' : 'Offline · No Network';
          simOfflineBtn.textContent = 'Restore Online';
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
          data.records.forEach(function (rec) {
            const tr = document.createElement('tr');
            const roleTag = rec.visibility === 'admin' && currentRole === 'admin'
              ? ' · <span style="color: var(--accent); font-weight: 600;">Admin Audit</span>'
              : '';
            tr.innerHTML =
              '<td><strong>' + rec.id + '</strong><div class="client-meta">' + rec.updatedAt + '</div></td>' +
              '<td><span class="client-name">' + rec.client + '</span><span class="client-meta">' + rec.project + ' · ' + rec.location + roleTag + '</span></td>' +
              '<td class="amount">' + formatPkr(rec.amountPkr) + '</td>' +
              '<td><span class="' + statusClass(rec.status) + '">' + rec.status + '</span></td>';
            recordsBody.appendChild(tr);
          });
        } catch (err) {
          recordsBody.innerHTML =
            '<tr><td colspan="4" style="color: var(--rose); text-align: center; padding: 18px;">Unable to load records (' +
            String(err.message || err) + '). Check connection and retry.</td></tr>';
        }
      }

      async function runPingTest() {
        pingBtn.disabled = true;
        pingBtn.textContent = 'Pinging (3×)…';
        const pings = [];
        try {
          for (let i = 0; i < 3; i++) {
            const t0 = performance.now();
            const res = await fetch('/api/health?t=' + Date.now() + '-' + i, { cache: 'no-store' });
            const payload = await res.json();
            const elapsed = Math.round((performance.now() - t0) * 10) / 10;
            pings.push(elapsed);
            document.getElementById('ping-' + (i + 1)).textContent = elapsed.toFixed(1) + ' ms';
            if (payload.timestamp) {
              document.getElementById('diag-timestamp').textContent = payload.timestamp;
            }
            if (payload.platform) {
              document.getElementById('diag-platform').textContent = payload.platform;
            }
            if (payload.version) {
              document.getElementById('diag-version').textContent = payload.version;
            }
          }
          const sorted = pings.slice().sort(function (a, b) { return a - b; });
          const median = sorted[1];
          document.getElementById('ping-median').textContent = median.toFixed(1) + ' ms';
          document.getElementById('ping-note').textContent =
            'Completed 3× GET /api/health at ' + new Date().toLocaleTimeString();
        } catch (err) {
          document.getElementById('ping-note').textContent = 'Ping failed: ' + String(err.message || err);
        } finally {
          pingBtn.disabled = false;
          pingBtn.textContent = 'Run 3× Ping Test';
        }
      }

      async function runUploadCheck() {
        uploadBtn.disabled = true;
        uploadBtn.textContent = 'Uploading 10 KB…';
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
          document.getElementById('upload-status').textContent = 'Verified ✓';
        } catch (err) {
          document.getElementById('upload-status').textContent = 'Failed';
          document.getElementById('upload-rtt').textContent = String(err.message || 'Error');
        } finally {
          uploadBtn.disabled = false;
          uploadBtn.textContent = 'Run 10 KB Upload Check';
        }
      }

      roleBtn.addEventListener('click', function () {
        currentRole = currentRole === 'member' ? 'admin' : 'member';
        roleLabel.textContent =
          currentRole === 'member' ? 'Demo Mode · Startup Member' : 'Demo Mode · Startup Admin';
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
