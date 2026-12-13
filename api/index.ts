import { handle } from 'hono/vercel';
import { createApp } from '../src/app.js';

const app = createApp({
  platform: process.env.PLATFORM_NAME || 'Vercel Serverless',
  runtime: `Vercel Node.js ${process.version}`,
  version: process.env.APP_VERSION || 'v1.0',
  region: process.env.VERCEL_REGION || 'iad1',
});

const handler = handle(app);

export const GET = handler;
export const POST = handler;
export const HEAD = handler;
export const OPTIONS = handler;
