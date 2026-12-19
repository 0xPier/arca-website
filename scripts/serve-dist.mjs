import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

const root = join(process.cwd(), 'dist');
const port = Number(process.env.PORT || 4321);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function readTarget(pathname) {
  const decoded = decodeURIComponent(pathname);
  const candidate = normalize(join(root, decoded));
  if (candidate !== root && !candidate.startsWith(root + sep)) {
    return { status: 403, file: null };
  }

  try {
    const info = await stat(candidate);
    if (info.isDirectory()) {
      const indexFile = join(candidate, 'index.html');
      return { status: 200, file: await readFile(indexFile), candidate: indexFile };
    }
    return { status: 200, file: await readFile(candidate), candidate };
  } catch {
    try {
      const htmlFile = join(root, `${decoded}.html`);
      return { status: 200, file: await readFile(htmlFile), candidate: htmlFile };
    } catch {
      const notFound = await readFile(join(root, '404.html'));
      return { status: 404, file: notFound, candidate: '404.html' };
    }
  }
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', `http://127.0.0.1:${port}`);
    const result = await readTarget(url.pathname);
    if (result.status === 403 || !result.file) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    const type = types[extname(result.candidate)] ?? 'application/octet-stream';
    res.writeHead(result.status, { 'Content-Type': type });
    res.end(result.file);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Static dist server listening on http://127.0.0.1:${port}`);
});
