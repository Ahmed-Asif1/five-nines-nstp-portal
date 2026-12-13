import { createApp } from '../../src/app.js';

const app = createApp({
  platform: process.env.PLATFORM_NAME || 'Netlify Functions',
  runtime: `Netlify Node.js ${process.version}`,
  version: process.env.APP_VERSION || 'v1.0',
  region: process.env.AWS_REGION || 'us-east-2',
});

export default async function handler(request: Request): Promise<Response> {
  return app.fetch(request);
}

export const config = {
  path: '/*',
};
