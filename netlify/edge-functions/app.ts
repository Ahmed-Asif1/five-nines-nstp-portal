import { createApp } from '../../src/app.js';

declare const Deno:
  | { env?: { get(key: string): string | undefined } }
  | undefined;

function getDenoEnv(key: string): string | undefined {
  try {
    return typeof Deno !== 'undefined' ? Deno.env?.get(key) : undefined;
  } catch {
    return undefined;
  }
}

const app = createApp({
  platform: 'Netlify Edge Functions',
  runtime: 'Netlify Edge (Deno)',
  version: 'v1.0',
  region: 'Global Edge',
});

export default async function handler(request: Request): Promise<Response> {
  return app.fetch(request, {
    PLATFORM_NAME: getDenoEnv('PLATFORM_NAME') || 'Netlify Edge Functions',
    APP_VERSION: getDenoEnv('APP_VERSION') || 'v1.0',
    APP_RUNTIME: 'Netlify Edge (Deno)',
    APP_REGION: 'Global Edge',
  });
}
