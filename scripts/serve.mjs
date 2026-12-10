import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { basePath, stripBasePath } from '../src/paths.js';

const root = resolve(new URL('../dist', import.meta.url).pathname);
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  console.error('PORT must be an integer between 0 and 65535.');
  process.exit(1);
}
let candidatePort = port;
const lastPort = Math.min(port + 20, 65535);
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.woff2':'font/woff2','.zip':'application/zip','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8' };
types['.mp4'] = 'video/mp4';
const server = createServer(async (req, res) => {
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
    const headers = { 'Content-Type': types[extname(filename)] || 'application/octet-stream', 'Content-Length': body.length };
    if (extname(filename) === '.mp4') {
      headers['Accept-Ranges'] = 'bytes';
      if (req.headers.range && req.method === 'GET') {
        const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        const start = range?.[1] ? Number(range[1]) : range?.[2] ? Math.max(0, body.length - Number(range[2])) : NaN;
        const end = range?.[1] && range?.[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start > end || start >= body.length) {
          res.writeHead(416, { 'Content-Range': `bytes */${body.length}`, 'Content-Length': 0 }).end(); return;
        }
        headers['Content-Range'] = `bytes ${start}-${end}/${body.length}`;
        headers['Content-Length'] = end - start + 1;
        res.writeHead(206, headers).end(body.subarray(start, end + 1)); return;
      }
    }
    res.writeHead(200, headers).end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404, { 'Content-Type':'text/html; charset=utf-8' }).end(await readFile(resolve(root, '404.html')));
  }
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE' && candidatePort < lastPort) {
    console.log(`Port ${candidatePort} is busy; trying ${candidatePort + 1}...`);
    candidatePort += 1;
    server.listen(candidatePort, '127.0.0.1');
    return;
  }
  if (error.code === 'EADDRINUSE') {
    console.error(`Ports ${port}–${lastPort} are busy. Choose another starting port, for example: PORT=4000 npm run serve`);
  } else if (error.code === 'EPERM' || error.code === 'EACCES') {
    console.error(`Cannot start the preview: this environment does not allow listening on 127.0.0.1:${candidatePort}. Run npm run serve in your Mac's Terminal.`);
  } else {
    console.error(`Cannot start the preview: ${error.message}`);
  }
  process.exitCode = 1;
});

server.on('listening', () => {
  const activePort = server.address().port;
  console.log(`中文预览: http://127.0.0.1:${activePort}${basePath}/zh/`);
  console.log(`English: http://127.0.0.1:${activePort}${basePath}/en/`);
  console.log('Keep this terminal open while previewing. Press Ctrl+C to stop.');
});

server.listen(candidatePort, '127.0.0.1');
