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

// Load local .env if present (never overwrites existing process.env)
try {
  const envFile = path.join(ROOT, '.env');
  if (fs.existsSync(envFile)) {
    fs.readFileSync(envFile, 'utf8').split(/\r?\n/).forEach(line => {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && process.env[m[1]] === undefined) {
        process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
      }
    });
  }
} catch (_) {}

// Non-secret public configuration injected at build time (server secrets stay strictly in /api/*)
const PUBLIC_ENV = {
  SITE_URL: (process.env.SITE_URL || 'https://airawat.org').replace(/\/+$/, ''),
  FILES_BASE_URL: (process.env.FILES_BASE_URL || 'https://airawat.org/files').replace(/\/+$/, ''),
  RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI',
  PLATFORM_VIDEO_URL: process.env.PLATFORM_VIDEO_URL || '',
  PROPERTY_TAX_VIDEO_URL: process.env.PROPERTY_TAX_VIDEO_URL || ''
};

function replacePublicEnv(str) {
  return String(str)
    .replace(/__SITE_URL__/g, PUBLIC_ENV.SITE_URL)
    .replace(/__FILES_BASE_URL__/g, PUBLIC_ENV.FILES_BASE_URL)
    .replace(/__RECAPTCHA_SITE_KEY__/g, PUBLIC_ENV.RECAPTCHA_SITE_KEY)
    .replace(/__PLATFORM_VIDEO_URL__/g, PUBLIC_ENV.PLATFORM_VIDEO_URL)
    .replace(/__PROPERTY_TAX_VIDEO_URL__/g, PUBLIC_ENV.PROPERTY_TAX_VIDEO_URL);
}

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

function escAttr(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function routePath(r) {
  if (r === 'home') return '/';
  if (r === 'case-studies') return '/case-studies';
  if (r === 'job-apply') return '/jobs/apply';
  if (r.startsWith('product-')) return '/products/' + r.slice(8);
  if (r.startsWith('case-')) return '/case-studies/' + r.slice(5);
  if (r.startsWith('blog-')) return '/blogs/' + r.slice(5);
  return '/' + r;
}

function buildPagesForRoute(enhancedPages, activeRoute, productMeta) {
  const joined = enhancedPages.map(pg => {
    const rm = pg.match(/<section\b[^>]*\bdata-route="([^"]+)"[^>]*>/i);
    const rName = rm ? rm[1] : '';
    const isAct = rName === activeRoute;
    let out = pg.replace(/<section\b([^>]*\bdata-route="[^"]+"[^>]*)>/i, (m, attrs) => {
      let a = attrs.replace(/\s+is-active\b/g, '');
      if (isAct) a = a.replace(/class="([^"]*)"/i, 'class="$1 is-active"');
      return `<section${a}>`;
    });
    if (!isAct) {
      out = out.replace(/<h1(\b[^>]*)>/gi, '<h2 data-spa-h1="1"$1>').replace(/<\/h1>/gi, '</h2>');
    }
    if (productMeta && out.includes('<div id="productPages"></div>')) {
      const pre = `<div id="productPages"><section class="page is-active" data-route="product-${escAttr(productMeta.slug)}" data-prerender="1"><div class="phead prod-head"><div class="wrap"><h1>${escAttr(productMeta.name)}</h1><p class="lead">${escAttr(productMeta.promise)}</p></div></div></section></div>`;
      out = out.replace('<div id="productPages"></div>', () => pre);
    }
    return out;
  }).join('\n');
  return joined;
}

function applyRouteMeta(html, info) {
  const fullTitle = info.route === 'home'
    ? 'Airawat Research Foundation · National AI CoE for Sustainable Cities'
    : `${info.title} · Airawat Research Foundation`;
  const desc = info.desc || "Airawat Research Foundation is India's National AI Centre of Excellence for Sustainable Cities, led by IIT Kanpur. Turning urban AI research into live city products.";
  const url = PUBLIC_ENV.SITE_URL + info.path;
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escAttr(fullTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/i, `<meta name="description" content="${escAttr(desc)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/i, `<link rel="canonical" href="${escAttr(url)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/i, `<meta property="og:url" content="${escAttr(url)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/i, `<meta property="og:title" content="${escAttr(fullTitle)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/i, `<meta property="og:description" content="${escAttr(desc)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/i, `<meta name="twitter:title" content="${escAttr(fullTitle)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/i, `<meta name="twitter:description" content="${escAttr(desc)}">`);
  if (info.route === 'login') {
    out = out.replace(/<meta name="robots" content="[^"]*">/i, '<meta name="robots" content="noindex, nofollow">');
  }
  return out;
}

function build() {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'build.json'), 'utf8'));
  const dist = path.join(ROOT, 'dist');
  fs.mkdirSync(path.join(dist, 'css'), { recursive: true });
  fs.mkdirSync(path.join(dist, 'js'), { recursive: true });

  const rawCss = cfg.styles.map(f => read(f)).join('\n');
  const minCss = minifyCss(rawCss);
  fs.writeFileSync(path.join(dist, 'css', 'styles.css'), minCss);

  const js = replacePublicEnv(cfg.scripts.map(f => read(f).trim()).join('\n'));
  fs.writeFileSync(path.join(dist, 'js', 'app.js'), js);

  const ver = Date.now().toString(36);
  let baseHtml = read(cfg.template)
    .replace('href="css/styles.css"', `href="css/styles.css?v=${ver}"`)
    .replace('src="js/app.js"', `src="js/app.js?v=${ver}"`);
  for (const p of cfg.partials) {
    const partialHtml = enhanceImgs(read(`src/partials/${p}.html`), p === 'footer');
    baseHtml = baseHtml.replace(`<!-- @partial ${p} -->`, () => partialHtml);
  }
  const pageContents = cfg.pages.map(read);
  const enhancedPages = pageContents.map(p => enhanceImgs(p, true));

  // Collect all static page routes + 12 product routes for clean-URL pre-rendering & sitemap
  const routes = [];
  for (const raw of pageContents) {
    const rm = raw.match(/<section\b[^>]*\bdata-route="([^"]+)"[^>]*>/i);
    if (!rm) continue;
    const r = rm[1];
    const tm = rm[0].match(/\bdata-title="([^"]+)"/i);
    const lm = raw.match(/<p\b[^>]*class="[^"]*\blead\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
    const desc = lm ? lm[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 160) : '';
    routes.push({ route: r, path: routePath(r), title: tm ? tm[1] : r, desc, product: null });
  }
  try {
    const prodSrc = read('src/scripts/08-data-products.js');
    const products = new Function(prodSrc + '; return PRODUCTS;')();
    for (const p of products) {
      routes.push({
        route: 'product-' + p.slug,
        path: '/products/' + p.slug,
        title: p.name,
        desc: `${p.promise} ${p.card}`.replace(/\s+/g, ' ').trim().slice(0, 160),
        product: p
      });
    }
  } catch (e) {
    console.warn('Could not parse products for pre-rendering:', e.message);
  }

  for (const info of routes) {
    let pageHtml = baseHtml.replace('<!-- @pages -->', () => buildPagesForRoute(enhancedPages, info.route, info.product));
    pageHtml = replacePublicEnv(applyRouteMeta(pageHtml, info));
    if (info.path === '/') {
      fs.writeFileSync(path.join(dist, 'index.html'), pageHtml);
    } else {
      const targetDir = path.join(dist, info.path.replace(/^\/+/, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml);
    }
  }

  copyDir(path.join(ROOT, 'src', 'assets'), path.join(dist, 'assets'));
  const seoDir = path.join(ROOT, 'src', 'seo');
  if (fs.existsSync(seoDir)) copyDir(seoDir, dist);

  // Auto-generate full sitemap.xml covering all clean pre-rendered URLs (excluding /login)
  const today = new Date().toISOString().slice(0, 10);
  const smUrls = routes.filter(r => r.route !== 'login').map(r => {
    const prio = r.path === '/' ? '1.0' : (r.path.split('/').length === 2 ? '0.9' : '0.8');
    return `  <url>\n    <loc>https://airawat.org${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
  });
  smUrls.push(`  <url>\n    <loc>https://airawat.org/llms.txt</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${smUrls.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml);

  // Branded 404 page for unknown URLs (UX-008)
  const notFoundHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="/">
<title>Page not found · Airawat Research Foundation</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" type="image/png" href="assets/images/brand/airawat-logo.png">
<link rel="stylesheet" href="css/styles.css?v=${ver}">
</head>
<body style="min-height:100vh;display:grid;place-items:center;background:#111;color:#F5F3EC;padding:24px">
  <main style="max-width:560px;text-align:left">
    <p style="font-family:var(--mono);font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;color:#C99AA2;margin-bottom:14px">404 · Page not found</p>
    <h1 class="h-lg" style="color:#fff;margin-bottom:16px">We couldn't find that page.</h1>
    <p style="color:#C8C4BC;line-height:1.6;margin-bottom:28px">The link may be outdated or mistyped. You can head back to the Airawat homepage or jump straight to our products, case studies, or contact page.</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px">
      <a href="/" class="btn btn-primary">Go to Home</a>
      <a href="/products" class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.3)">Explore Products</a>
      <a href="/case-studies" class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.3)">Case Studies</a>
      <a href="/join" class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.3)">Contact Us</a>
    </div>
  </main>
</body>
</html>`;
  fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml);

  console.log(`Built dist/ : ${cfg.pages.length} page partials, ${routes.length} pre-rendered URLs, ${cfg.styles.length} stylesheets, ${cfg.scripts.length} scripts`);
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
    const apiRoutes = {
      '/api/contact': './api/contact.js',
      '/api/jobs': './api/jobs.js',
      '/api/tenders': './api/tenders.js',
      '/api/job-apply': './api/job-apply.js',
      '/api/auth/login': './api/auth/login.js'
    };
    if (apiRoutes[p]) {
      try {
        delete require.cache[require.resolve(apiRoutes[p])];
        return require(apiRoutes[p])(req, res);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: 'Local API handler unavailable' }));
      }
    }
    if (p === '/favicon.ico') p = '/assets/images/brand/airawat-logo.png';
    if (p.endsWith('/')) p += 'index.html';
    let f = path.join(ROOT, 'dist', path.normalize(p).replace(/^([.][.][\/\\])+/, ''));
    if (f.startsWith(path.join(ROOT, 'dist')) && fs.existsSync(f) && fs.statSync(f).isDirectory()) {
      f = path.join(f, 'index.html');
    }
    if (!f.startsWith(path.join(ROOT, 'dist')) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
      const nf = path.join(ROOT, 'dist', '404.html');
      if (fs.existsSync(nf)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return fs.createReadStream(nf).pipe(res);
      }
      res.writeHead(404);
      return res.end('Not found');
    }
    const ext = path.extname(f).toLowerCase();
    const isAsset = p.startsWith('/assets/');
    const cache = ext === '.html' ? 'no-cache' : (isAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=3600');
    const stat = fs.statSync(f);
    const headers = {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Cache-Control': cache,
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'SAMEORIGIN',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'Content-Security-Policy': "default-src 'self'; script-src 'self' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://www.google.com/recaptcha/enterprise.js; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://i.ytimg.com; font-src 'self'; media-src 'self' blob:; connect-src 'self' https://www.google.com/recaptcha/; frame-src 'self' https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/ https://www.youtube.com https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'"
    };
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
  let t, lastBuild = Date.now();
  console.log('Watching src/ ...');
  fs.watch(path.join(ROOT, 'src'), { recursive: true }, (_ev, fname) => {
    if (!fname) return;
    try {
      const st = fs.statSync(path.join(ROOT, 'src', fname));
      if (st.mtimeMs <= lastBuild) return;
    } catch (_) {}
    clearTimeout(t);
    t = setTimeout(() => {
      try { build(); lastBuild = Date.now(); } catch (e) { console.error(e.message); }
    }, 250);
  });
}
