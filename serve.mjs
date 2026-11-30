// Serves site/ on 127.0.0.1:4392 for e2e.config.ts.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

createServer(async (request, response) => {
  const path = new URL(request.url ?? '/', 'http://127.0.0.1').pathname;
  try {
    const body = await readFile(new URL(`./site${path === '/' ? '/index.html' : path}`, import.meta.url));
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(4392, '127.0.0.1');
