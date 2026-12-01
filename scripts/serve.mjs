import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { basePath, stripBasePath } from '../src/paths.js';

const root = resolve(new URL('../dist', import.meta.url).pathname);
const port = Number(process.env.PORT || 3000);
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.woff2':'font/woff2','.zip':'application/zip','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8' };
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (basePath && (pathname === '/' || pathname === basePath)) {
      res.writeHead(302, { Location: basePath + '/' + url.search }).end(); return;
    }
    if (basePath && !pathname.startsWith(basePath + '/')) throw new Error('Outside site');
    let filename = resolve(root, `.${stripBasePath(pathname)}`);
    if (filename !== root && !filename.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    if ((await stat(filename)).isDirectory()) filename = resolve(filename, 'index.html');
    const body = await readFile(filename);
    res.writeHead(200, { 'Content-Type': types[extname(filename)] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404, { 'Content-Type':'text/html; charset=utf-8' }).end(await readFile(resolve(root, '404.html')));
  }
}).listen(port, '127.0.0.1', () => console.log(`Portfolio: http://localhost:${port}${basePath}/`));
