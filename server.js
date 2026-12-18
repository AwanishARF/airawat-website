#!/usr/bin/env node
/* ============================================================
   Local Development/Production Server for Airawat Website
   Serves static files from dist/ and handles API routes
   Usage: node server.js [port]
   ============================================================ */

const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT = __dirname;
const DIST_DIR = path.join(ROOT, 'dist');
const API_DIR = path.join(ROOT, 'api');
const DEFAULT_PORT = process.env.PORT || 3000;

// Load .env file if present
function loadEnvFile() {
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split(/\r?\n/).forEach(line => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && process.env[match[1]] === undefined) {
        let value = match[2].replace(/^['"]|['"]$/g, '');
        process.env[match[1]] = value;
      }
    });
  }
}

loadEnvFile();

// MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf'
};

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

// Security headers
function setSecurityHeaders(res, filePath) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://www.google.com/recaptcha/enterprise.js; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://i.ytimg.com; font-src 'self'; media-src 'self' blob:; connect-src 'self' https://www.google.com/recaptcha/; frame-src 'self' https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/ https://www.youtube.com https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'");
  
  // Cache static assets
  if (/\.(css|js|png|jpg|jpeg|gif|svg|woff|woff2|ttf|ico)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (filePath.endsWith('.html')) {
    res.setHeader('Cache-Control', 'no-cache');
  }
}

// Serve static file
function serveStaticFile(res, filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Not Found</h1>');
      return;
    }

    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Not Found</h1>');
      return;
    }

    const content = fs.readFileSync(filePath);
    const mimeType = getMimeType(filePath);
    
    setSecurityHeaders(res, filePath);
    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(content);
  } catch (error) {
    console.error('Error serving file:', error);
    res.writeHead(500, { 'Content-Type': 'text/html' });
    res.end('<h1>500 - Internal Server Error</h1>');
  }
}

// Handle API routes
async function handleApiRoute(req, res, apiPath) {
  try {
    const apiFilePath = path.join(API_DIR, apiPath + '.js');
    
    if (!fs.existsSync(apiFilePath)) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'API endpoint not found' }));
      return;
    }

    // Clear require cache to allow hot-reload in development
    delete require.cache[require.resolve(apiFilePath)];
    
    const handler = require(apiFilePath);
    
    // Mock request/response objects compatible with Vercel/Netlify
    const mockReq = {
      method: req.method,
      headers: req.headers,
      url: req.url,
      body: null
    };

    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        mockReq.body = body ? JSON.parse(body) : {};
      } catch (e) {
        mockReq.body = {};
      }

      const mockRes = {
        statusCode: 200,
        headers: {},
        body: '',
        
        setHeader(name, value) {
          this.headers[name] = value;
        },
        
        json(data) {
          this.setHeader('Content-Type', 'application/json');
          this.body = JSON.stringify(data);
          this.end();
        },
        
        end(data) {
          if (data) this.body = data;
          res.writeHead(this.statusCode, this.headers);
          res.end(this.body);
        }
      };

      try {
        await handler(mockReq, mockRes);
      } catch (error) {
        console.error('API handler error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Internal server error' }));
      }
    });
  } catch (error) {
    console.error('API route error:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'Internal server error' }));
  }
}

// Main request handler
function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  console.log(`${req.method} ${pathname}`);

  // API routes
  if (pathname.startsWith('/api/')) {
    const apiPath = pathname.slice(5); // Remove /api/
    handleApiRoute(req, res, apiPath);
    return;
  }

  // Static files
  let filePath = path.join(DIST_DIR, pathname);
  
  // Default to index.html for SPA routes
  if (pathname === '/' || !fs.existsSync(filePath)) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  serveStaticFile(res, filePath);
}

// Start server
const port = parseInt(process.argv[2]) || DEFAULT_PORT;
const server = http.createServer(handleRequest);

server.listen(port, () => {
  console.log(`\n=== Airawat Website Server ===`);
  console.log(`Server running at http://localhost:${port}`);
  console.log(`Serving static files from: ${DIST_DIR}`);
  console.log(`API routes from: ${API_DIR}`);
  console.log(`Press Ctrl+C to stop\n`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Try a different port:`);
    console.error(`  node server.js ${port + 1}`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});
