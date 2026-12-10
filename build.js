#!/usr/bin/env node
/*
  Airawat website build: assembles src/ into dist/ (no dependencies, Node 16+).
    node build.js            build once
    node build.js --watch    rebuild when anything in src/ changes
    node build.js --serve    build, then serve dist/ at http://localhost:8080 (also watches src/)
  Open the site through a server, not by double-clicking dist/index.html: browsers block the
  home-page hero (WebGL) and the video loader from reading local files.
  Output: dist/index.html, dist/css/styles.css, dist/js/app.js, dist/assets/**
  Order matters: styles and scripts are concatenated in the order listed in build.json,
  which is the original cascade and execution order. Add new files to build.json.
*/
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const ROOT = __dirname;
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const dimCache = new Map();
function getImageDims(relSrc) {
  if (dimCache.has(relSrc)) return dimCache.get(relSrc);
  const full = path.join(ROOT, 'src', relSrc);
  let res = null;
  try {
    const buf = fs.readFileSync(full);
    // PNG
    if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      res = { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
    }
    // JPEG
    else if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        const m = buf[i + 1];
        if (m === 0xc0 || m === 0xc1 || m === 0xc2) {
          res = { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
          break;
        }
        if (m === 0xd8 || m === 0xd9 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
        const len = buf.readUInt16BE(i + 2);
        if (len < 2) break;
        i += 2 + len;
      }
    }
    // WebP
    else if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X') {
        res = { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
      } else if (chunk === 'VP8 ' && buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a) {
        res = { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
      } else if (chunk === 'VP8L' && buf[20] === 0x2f) {
        const b = buf.readUInt32LE(21);
        res = { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
      }
    }
  } catch (_) {}
  dimCache.set(relSrc, res);
  return res;
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*([{};:,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function enhanceImgs(html, lazyByDefault) {
  return html.replace(/<img\b([^>]*)>/gi, (m, attrs) => {
    let out = attrs;
    const isAboveFold = /airawat-logo\.png|ministry-of-education-emblem\.png|iitk\.png/i.test(out);
    const srcM = out.match(/\bsrc=["']([^"']+)["']/i);
    if (srcM && srcM[1].startsWith('assets/') && !/\bwidth=/i.test(out) && !/\bheight=/i.test(out)) {
      const d = getImageDims(srcM[1]);
      if (d && d.w && d.h) out += ` width="${d.w}" height="${d.h}"`;
    }
    if (lazyByDefault && !isAboveFold && !/\bloading=/i.test(out)) out += ' loading="lazy"';
    if (!/\bdecoding=/i.test(out)) out += ' decoding="async"';
    return `<img${out}>`;
  });
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) {
      copyDir(a, b);
    } else {
      const sa = fs.statSync(a);
      let sb = null;
      try { sb = fs.statSync(b); } catch (_) {}
      if (!sb || sb.size !== sa.size || sb.mtimeMs < sa.mtimeMs) {
        fs.copyFileSync(a, b);
      }
    }
  }
}

function build() {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'build.json'), 'utf8'));
  const dist = path.join(ROOT, 'dist');
  fs.mkdirSync(path.join(dist, 'css'), { recursive: true });
  fs.mkdirSync(path.join(dist, 'js'), { recursive: true });

  const rawCss = cfg.styles.map(f => read(f)).join('\n');
  const minCss = minifyCss(rawCss);
  fs.writeFileSync(path.join(dist, 'css', 'styles.css'), minCss);

  const js = cfg.scripts.map(f => read(f).trim()).join('\n');
  fs.writeFileSync(path.join(dist, 'js', 'app.js'), js);

  const ver = Date.now().toString(36);
  let html = read(cfg.template)
    .replace('href="css/styles.css"', `href="css/styles.css?v=${ver}"`)
    .replace('src="js/app.js"', `src="js/app.js?v=${ver}"`);
  for (const p of cfg.partials) {
    const partialHtml = enhanceImgs(read(`src/partials/${p}.html`), p === 'footer');
    html = html.replace(`<!-- @partial ${p} -->`, () => partialHtml);
  }
  html = html.replace('<!-- @pages -->', () => enhanceImgs(cfg.pages.map(read).join('\n'), true));
  fs.writeFileSync(path.join(dist, 'index.html'), html);

  copyDir(path.join(ROOT, 'src', 'assets'), path.join(dist, 'assets'));
  const seoDir = path.join(ROOT, 'src', 'seo');
  if (fs.existsSync(seoDir)) copyDir(seoDir, dist);
  console.log(`Built dist/ : ${cfg.pages.length} page partials, ${cfg.styles.length} stylesheets, ${cfg.scripts.length} scripts`);
}

build();
if (process.argv.includes('--serve')) {
  const http = require('http');
  const TYPES = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json',
    '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml',
    '.woff2':'font/woff2', '.pdf':'application/pdf', '.mp4':'video/mp4', '.ico':'image/png', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8' };
  const COMPRESS = new Set(['.html', '.css', '.js', '.json', '.svg']);
  const port = +(process.env.PORT || 8080);
  http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/favicon.ico') p = '/assets/images/brand/airawat-logo.png';
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, 'dist', path.normalize(p).replace(/^([.][.][\/\\])+/, ''));
    if (!f.startsWith(path.join(ROOT, 'dist')) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
    const ext = path.extname(f).toLowerCase();
    const isAsset = p.startsWith('/assets/');
    const cache = ext === '.html' ? 'no-cache' : (isAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=3600');
    const stat = fs.statSync(f);
    const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cache, 'Accept-Ranges': 'bytes' };
    const range = req.headers.range;
    if (range && ext === '.mp4') {
      const m = range.match(/bytes=(\d*)-(\d*)/);
      const start = m && m[1] ? parseInt(m[1], 10) : 0;
      const end = m && m[2] ? Math.min(parseInt(m[2], 10), stat.size - 1) : stat.size - 1;
      headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
      headers['Content-Length'] = end - start + 1;
      res.writeHead(206, headers);
      fs.createReadStream(f, { start, end }).pipe(res);
    } else if (COMPRESS.has(ext) && /\bgzip\b/i.test(req.headers['accept-encoding'] || '')) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(200, headers);
      fs.createReadStream(f).pipe(zlib.createGzip()).pipe(res);
    } else {
      headers['Content-Length'] = stat.size;
      res.writeHead(200, headers);
      fs.createReadStream(f).pipe(res);
    }
  }).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}`));
}
if (process.argv.includes('--watch') || process.argv.includes('--serve')) {
  let t; console.log('Watching src/ ...');
  fs.watch(path.join(ROOT, 'src'), { recursive: true }, () => { clearTimeout(t); t = setTimeout(() => { try { build(); } catch (e) { console.error(e.message); } }, 150); });
}
