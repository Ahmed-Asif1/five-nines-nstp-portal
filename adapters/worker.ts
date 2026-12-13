import { createApp } from '../src/app.js';

const app = createApp({
  platform: 'Cloudflare Workers',
  runtime: 'Cloudflare Workers (V8 Isolate)',
  version: 'v1.0',
  region: 'Global Edge',
});

export default app;
