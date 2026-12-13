import { serve } from '@hono/node-server';
import { createApp } from '../src/app.js';

function detectPlatform(): string {
  if (process.env.PLATFORM_NAME) return process.env.PLATFORM_NAME;
  if (process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_PROJECT_ID) {
    return 'Railway (Docker)';
  }
  if (process.env.CONTAINER_APP_NAME || process.env.WEBSITE_SITE_NAME) {
    return 'Microsoft Azure';
  }
  return 'Local Node.js';
}

const platform = detectPlatform();
const version = process.env.APP_VERSION || 'v1.0';
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';

const app = createApp({
  platform,
  runtime: `Node.js ${process.version}`,
  version,
  region:
    process.env.RAILWAY_REGION ||
    process.env.REGION_NAME ||
    process.env.APP_REGION ||
    'local',
});

serve(
  {
    fetch: app.fetch,
    port,
    hostname: host,
  },
  (info) => {
    console.log(
      `[NSTP Pulse] Running on http://localhost:${info.port} (Platform: ${platform}, Version: ${version})`,
    );
  },
);
