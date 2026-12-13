import { Hono } from 'hono';
import { renderPortalHtml } from './ui.js';

export interface AppConfig {
  platform?: string;
  runtime?: string;
  version?: string;
  region?: string;
}

export interface StartupRecord {
  id: string;
  client: string;
  location: string;
  project: string;
  amountPkr: number;
  status: 'Paid' | 'Pending' | 'In Review';
  updatedAt: string;
  visibility: 'member' | 'admin';
}

type Bindings = {
  PLATFORM_NAME?: string;
  APP_VERSION?: string;
  APP_RUNTIME?: string;
  APP_REGION?: string;
};

const SAMPLE_RECORDS: StartupRecord[] = [
  {
    id: 'INV-2026-041',
    client: 'Margalla Robotics',
    location: 'NSTP Hatch 8',
    project: 'Autonomous Rover Telemetry Setup',
    amountPkr: 185000,
    status: 'Paid',
    updatedAt: '2026-12-10',
    visibility: 'member',
  },
  {
    id: 'INV-2026-042',
    client: 'Indus AgriSense',
    location: 'NSTP Alpha Tower',
    project: 'IoT Soil Sensor Dashboard Q4',
    amountPkr: 142500,
    status: 'Pending',
    updatedAt: '2026-12-11',
    visibility: 'member',
  },
  {
    id: 'INV-2026-043',
    client: 'Khyber MedAI Labs',
    location: 'NSTP Hatch 8',
    project: 'Clinic Intake Portal Prototype',
    amountPkr: 260000,
    status: 'In Review',
    updatedAt: '2026-12-12',
    visibility: 'member',
  },
  {
    id: 'INV-2026-044',
    client: 'Potohar FinOps',
    location: 'NSTP Innovation Hub',
    project: 'Cloud Cost Audit & Budget Alerts',
    amountPkr: 95000,
    status: 'Paid',
    updatedAt: '2026-12-13',
    visibility: 'admin',
  },
];

function readProcessEnv(key: string): string | undefined {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env[key];
    }
  } catch {
    // Edge runtimes without Node process
  }
  return undefined;
}

function resolveRuntimeInfo(defaults: AppConfig, bindings?: Bindings) {
  const autoPlatform =
    readProcessEnv('VERCEL') || readProcessEnv('VERCEL_ENV')
      ? 'Vercel Serverless'
      : readProcessEnv('RAILWAY_ENVIRONMENT') || readProcessEnv('RAILWAY_PROJECT_ID')
        ? 'Railway (Docker)'
        : readProcessEnv('NETLIFY')
          ? 'Netlify Edge Functions'
          : readProcessEnv('CONTAINER_APP_NAME') || readProcessEnv('WEBSITE_SITE_NAME')
            ? 'Microsoft Azure'
            : undefined;

  const platform =
    bindings?.PLATFORM_NAME ||
    readProcessEnv('PLATFORM_NAME') ||
    autoPlatform ||
    defaults.platform ||
    'Local Node.js';

  const version =
    bindings?.APP_VERSION ||
    readProcessEnv('APP_VERSION') ||
    defaults.version ||
    'v1.0';

  const runtime =
    bindings?.APP_RUNTIME ||
    readProcessEnv('APP_RUNTIME') ||
    defaults.runtime ||
    (typeof process !== 'undefined' && process.versions?.node
      ? `Node.js ${process.versions.node}`
      : 'Edge Runtime');

  const region =
    bindings?.APP_REGION ||
    readProcessEnv('VERCEL_REGION') ||
    readProcessEnv('RAILWAY_REGION') ||
    readProcessEnv('REGION_NAME') ||
    readProcessEnv('APP_REGION') ||
    defaults.region ||
    'local';

  return { platform, version, runtime, region };
}

export function createApp(defaults: AppConfig = {}) {
  const app = new Hono<{ Bindings: Bindings }>();

  app.get('/', (c) => {
    const info = resolveRuntimeInfo(defaults, c.env);
    const timestamp = new Date().toISOString();
    c.header('Cache-Control', 'no-store');
    return c.html(
      renderPortalHtml({
        platform: info.platform,
        runtime: info.runtime,
        version: info.version,
        region: info.region,
        timestamp,
      }),
    );
  });

  app.get('/api/health', (c) => {
    const info = resolveRuntimeInfo(defaults, c.env);
    c.header('Cache-Control', 'no-store');
    return c.json({
      status: 'ok',
      service: 'nstp-pulse',
      platform: info.platform,
      runtime: info.runtime,
      version: info.version,
      region: info.region,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/records', (c) => {
    const info = resolveRuntimeInfo(defaults, c.env);
    const role = c.req.query('role') === 'admin' ? 'admin' : 'member';
    const records =
      role === 'admin'
        ? SAMPLE_RECORDS
        : SAMPLE_RECORDS.filter((r) => r.visibility === 'member' || r.id === 'INV-2026-044');

    c.header('Cache-Control', 'no-store');
    return c.json({
      demo: true,
      role,
      notice: 'Fictional NSTP Islamabad startup records — zero real PII.',
      count: records.length,
      platform: info.platform,
      version: info.version,
      records,
    });
  });

  app.post('/api/echo', async (c) => {
    const info = resolveRuntimeInfo(defaults, c.env);
    const contentType = c.req.header('content-type') || 'application/octet-stream';
    const rawBuffer = await c.req.arrayBuffer();
    const bytesReceived = rawBuffer.byteLength;

    let filename = 'nstp-demo-upload.bin';
    if (contentType.includes('application/json')) {
      try {
        const text = new TextDecoder().decode(rawBuffer);
        const parsed = JSON.parse(text) as { filename?: string };
        if (typeof parsed.filename === 'string' && parsed.filename.trim().length > 0) {
          filename = parsed.filename.slice(0, 80);
        }
      } catch {
        // Keep default filename if JSON is malformed
      }
    }

    c.header('Cache-Control', 'no-store');
    return c.json({
      status: 'received',
      demo: true,
      filename,
      contentType,
      bytesReceived,
      kilobytes: Number((bytesReceived / 1024).toFixed(2)),
      platform: info.platform,
      version: info.version,
      receivedAt: new Date().toISOString(),
    });
  });

  return app;
}

export const app = createApp();
export default app;
