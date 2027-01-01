'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number.parseInt(process.env.PORT || '3000', 10);
const PUBLIC_DIR = path.resolve(__dirname, 'public');

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4'
});

function sendPlainError(res, statusCode, message, method) {
  const headers = {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  };
  res.writeHead(statusCode, headers);
  if (method === 'HEAD') {
    res.end();
    return;
  }
  res.end(message);
}

function resolvePublicPath(rawUrl) {
  const requestUrl = rawUrl || '/';
  const pathnameRaw = requestUrl.split('?')[0].split('#')[0];

  let decoded;
  try {
    decoded = decodeURIComponent(pathnameRaw);
  } catch {
    return { error: 400, message: 'Bad Request' };
  }

  if (decoded.includes('\0') || decoded.includes('\\')) {
    return { error: 403, message: 'Forbidden' };
  }

  const normalizedRoute = decoded === '/' ? '/index.html' : decoded;
  const segments = normalizedRoute.split('/').filter(Boolean);

  for (const segment of segments) {
    if (segment === '.' || segment === '..' || segment.startsWith('.')) {
      return { error: 403, message: 'Forbidden' };
    }
  }

  const ext = path.extname(normalizedRoute).toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(MIME_TYPES, ext)) {
    return { error: 404, message: 'Not Found' };
  }

  const resolved = path.resolve(PUBLIC_DIR, ...segments);
  const publicPrefix = PUBLIC_DIR.endsWith(path.sep) ? PUBLIC_DIR : `${PUBLIC_DIR}${path.sep}`;
  if (!resolved.startsWith(publicPrefix)) {
    return { error: 403, message: 'Forbidden' };
  }

  return {
    filePath: resolved,
    contentType: MIME_TYPES[ext],
    isMedia: segments[0] === 'assets' && segments[1] === 'media'
  };
}

function parseByteRange(rangeHeader, totalSize) {
  if (!rangeHeader || typeof rangeHeader !== 'string') {
    return null;
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) {
    return { invalid: true };
  }

  const [, startRaw, endRaw] = match;
  if (startRaw === '' && endRaw === '') {
    return { invalid: true };
  }

  let start;
  let end;

  if (startRaw === '') {
    const suffixLength = Number.parseInt(endRaw, 10);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
      return { invalid: true };
    }
    start = Math.max(totalSize - suffixLength, 0);
    end = totalSize - 1;
  } else {
    start = Number.parseInt(startRaw, 10);
    end = endRaw === '' ? totalSize - 1 : Number.parseInt(endRaw, 10);
    if (!Number.isFinite(start) || !Number.isFinite(end)) {
      return { invalid: true };
    }
    if (start >= totalSize || start < 0 || end < start) {
      return { invalid: true };
    }
    end = Math.min(end, totalSize - 1);
  }

  return { start, end };
}

function handleRequest(req, res) {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendPlainError(res, 405, 'Method Not Allowed', method);
    return;
  }

  const target = resolvePublicPath(req.url);
  if (target.error) {
    sendPlainError(res, target.error, target.message, method);
    return;
  }

  fs.stat(target.filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      sendPlainError(res, 404, 'Not Found', method);
      return;
    }

    const totalSize = stats.size;
    const baseHeaders = {
      'Content-Type': target.contentType,
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    };

    if (target.isMedia) {
      baseHeaders['Cache-Control'] = 'public, max-age=86400';
    } else {
      baseHeaders['Cache-Control'] = 'no-cache';
    }

    const range = parseByteRange(req.headers.range, totalSize);
    if (range && range.invalid) {
      res.writeHead(416, {
        ...baseHeaders,
        'Content-Range': `bytes */${totalSize}`
      });
      res.end();
      return;
    }

    if (range) {
      const chunkLength = range.end - range.start + 1;
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${range.start}-${range.end}/${totalSize}`,
        'Content-Length': String(chunkLength)
      });

      if (method === 'HEAD') {
        res.end();
        return;
      }

      const stream = fs.createReadStream(target.filePath, {
        start: range.start,
        end: range.end
      });
      stream.on('error', () => {
        if (!res.headersSent) {
          sendPlainError(res, 500, 'Internal Server Error', method);
        } else {
          res.destroy();
        }
      });
      req.on('close', () => stream.destroy());
      stream.pipe(res);
      return;
    }

    res.writeHead(200, {
      ...baseHeaders,
      'Content-Length': String(totalSize)
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(target.filePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        sendPlainError(res, 500, 'Internal Server Error', method);
      } else {
        res.destroy();
      }
    });
    req.on('close', () => stream.destroy());
    stream.pipe(res);
  });
}

const server = http.createServer(handleRequest);

server.listen(PORT, HOST, () => {
  console.log(`Biology portfolio server listening at http://${HOST}:${PORT}`);
});
