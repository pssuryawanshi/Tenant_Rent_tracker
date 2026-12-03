/**
 * TenantPulse - Lightweight HTTP Server with Multi-Device Sync
 * Zero external dependencies (Pure Node.js built-ins)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');

const PORT = process.env.PORT || 8080;
const DIR = __dirname;
const DB_FILE = path.join(DIR, 'database.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function getLocalIpAddress() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

const localIp = getLocalIpAddress();

const server = http.createServer((req, res) => {
  // CORS Headers for multi-device support
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const cleanUrl = req.url.split('?')[0];

  // API 1: Network Info for Mobile Access Modal
  if (cleanUrl === '/api/info' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ip: localIp,
      port: PORT,
      localUrl: `http://localhost:${PORT}`,
      networkUrl: `http://${localIp}:${PORT}`
    }));
    return;
  }

  // API 2: Centralized Database Sync (Phone <-> PC)
  if (cleanUrl === '/api/data') {
    if (req.method === 'GET') {
      if (fs.existsSync(DB_FILE)) {
        try {
          const content = fs.readFileSync(DB_FILE, 'utf8');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(content);
          return;
        } catch (e) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to read database file' }));
          return;
        }
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ exists: false }));
        return;
      }
    } else if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => {
        body += chunk;
      });
      req.on('end', () => {
        try {
          JSON.parse(body); // Validate JSON payload
          fs.writeFileSync(DB_FILE, body, 'utf8');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, savedAt: new Date().toISOString() }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
        }
      });
      return;
    }
  }

  // Static File Serving
  let reqPath = decodeURI(cleanUrl);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const filePath = path.join(DIR, reqPath);

  // Security check: restrict within project directory
  if (!filePath.startsWith(DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });

    fs.createReadStream(filePath).pipe(res);
  });
});

// Bind to 0.0.0.0 to listen on all network interfaces
server.listen(PORT, '0.0.0.0', () => {
  const localUrl = `http://localhost:${PORT}`;
  const networkUrl = `http://${localIp}:${PORT}`;

  console.log('===============================================================');
  console.log('       TENANTPULSE SERVER IS RUNNING & MULTI-DEVICE READY      ');
  console.log('===============================================================');
  console.log(`  💻 PC / Localhost:     ${localUrl}`);
  console.log(`  📱 Mobile Phone URL:   ${networkUrl}`);
  console.log('---------------------------------------------------------------');
  console.log('  HOW TO OPEN ON MOBILE PHONE:');
  console.log('  1. Connect your phone to the SAME Wi-Fi network as this PC.');
  console.log(`  2. Open Chrome or Safari on your phone.`);
  console.log(`  3. Type into the address bar: ${networkUrl}`);
  console.log('---------------------------------------------------------------');
  console.log('  🔄 Automatic Phone <-> PC Database Sync: ACTIVE');
  console.log('  Press Ctrl+C in this terminal window to stop the server.');
  console.log('===============================================================');

  // Launch browser on PC
  exec(`start ${localUrl}`);
});
