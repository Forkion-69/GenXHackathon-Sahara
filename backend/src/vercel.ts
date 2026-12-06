import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApp } from './app.factory.js';

type RequestListener = (req: IncomingMessage, res: ServerResponse) => void;

let cachedServer: Promise<RequestListener> | null = null;

async function getServer(): Promise<RequestListener> {
  if (!cachedServer) {
    cachedServer = (async () => {
      const app = await createApp();
      await app.init();
      return app.getHttpAdapter().getInstance() as RequestListener;
    })().catch((error: unknown) => {
      cachedServer = null;
      throw error;
    });
  }
  return cachedServer;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  const server = await getServer();
  return new Promise<void>((resolve, reject) => {
    res.once('finish', resolve);
    res.once('close', resolve);
    try {
      server(req, res);
    } catch (error) {
      reject(error instanceof Error ? error : new Error(String(error)));
    }
  });
}
