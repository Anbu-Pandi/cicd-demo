// serve.js - tiny local web server for dist/ (npm start).
// Needed because browsers block ES modules (<script type="module">) on file:// URLs.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = process.env.PORT || 8080;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

createServer(async (req, res) => {
  const urlPath = new URL(req.url, 'http://localhost').pathname;
  const file = path.normalize(path.join(dist, urlPath === '/' ? 'index.html' : urlPath));
  if (!file.startsWith(dist)) { res.writeHead(403).end('Forbidden'); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}  (Ctrl+C to stop)`));
