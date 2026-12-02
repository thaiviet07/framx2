import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const ASSETS_DIR = path.join(PUBLIC_DIR, 'assets');

const BASE_ORIGIN = 'https://halden-saas-template.webflow.io';
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const SEED_ROUTES = [
  '/',
  '/home-dark',
  '/home-monument',
  '/home-monument-dark',
  '/home-cobalt',
  '/home-cobalt-dark',
  '/platform',
  '/intelligence',
  '/integrations',
  '/trust',
  '/editions',
  '/partners',
  '/product/visibility',
  '/product/planning',
  '/product/source',
  '/product/transport',
  '/product/risk',
  '/product/footprint',
  '/industries',
  '/industry/automotive',
  '/industry/life-sciences',
  '/industry/consumer-goods',
  '/industry/retail',
  '/industry/industrial-manufacturing',
  '/industry/high-tech',
  '/customers',
  '/customer-story/norrvik-automotive',
  '/customer-story/veranth-pharma',
  '/customer-story/marlow-reid',
  '/customer-story/kaiden-electronics',
  '/customer-story/tornvale-industrial',
  '/customer-story/brightfold-foods',
  '/resources',
  '/resource/state-of-supply-2026',
  '/events',
  '/newsroom',
  '/press-release/intelligence-across-six-products',
  '/press-release/q3-2026-results',
  '/press-release/uae-data-region',
  '/press-release/state-of-supply-2026',
  '/company',
  '/leadership',
  '/careers',
  '/investors',
  '/contact',
  '/sign-in',
  '/legal-page/terms',
  '/legal-page/privacy',
  '/legal-page/cookies',
  '/legal-page/accessibility',
  '/legal-page/modern-slavery',
  '/style-guide',
  '/instructions',
  '/licenses',
  '/changelog',
];

const IGNORE_HOST_PATTERNS = [
  /^https?:\/\/halden-saas-template\.webflow\.io/i,
  /^https?:\/\/webflow\.com/i,
  /^https?:\/\/(www\.)?w3\.org/i,
  /^https?:\/\/validation-worker\.createsomething\.workers\.dev/i,
  /^https?:\/\/ajax\.googleapis\.com\/ajax\/libs\/webfont/i,
  /^https?:\/\/fonts\.googleapis\.com/i,
  /^https?:\/\/fonts\.gstatic\.com/i,
];

const EXT_FROM_MIME = {
  'text/css': '.css',
  'text/javascript': '.js',
  'application/javascript': '.js',
  'application/x-javascript': '.js',
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/svg+xml': '.svg',
  'image/gif': '.gif',
  'image/x-icon': '.ico',
  'image/vnd.microsoft.icon': '.ico',
  'font/woff2': '.woff2',
  'font/woff': '.woff',
  'font/ttf': '.ttf',
  'font/otf': '.otf',
  'application/font-woff2': '.woff2',
  'application/font-woff': '.woff',
};

function shortHash(value) {
  return crypto.createHash('sha1').update(value).digest('hex').slice(0, 10);
}

function normalizeRoute(rawHref) {
  if (!rawHref) return null;
  let href = rawHref.trim();
  if (
    href.startsWith('#') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('javascript:')
  ) {
    return null;
  }
  if (href.startsWith(BASE_ORIGIN)) {
    href = href.slice(BASE_ORIGIN.length) || '/';
  } else if (/^https?:\/\//i.test(href) || href.startsWith('//')) {
    return null;
  }
  if (!href.startsWith('/')) return null;

  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return '/';
  if (clean.startsWith('/assets/')) return null;
  if (/\.(png|jpe?g|webp|avif|svg|gif|ico|css|js|woff2?|ttf|pdf|xml)$/i.test(clean)) {
    return null;
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

function shouldDownloadAsset(rawUrl) {
  if (!rawUrl || !rawUrl.startsWith('http')) return false;
  for (const rx of IGNORE_HOST_PATTERNS) {
    if (rx.test(rawUrl)) return false;
  }
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.hostname === 'cdn.prod.website-files.com' ||
      parsed.hostname === 'd3e54v103j8qbb.cloudfront.net' ||
      parsed.hostname === 'cdn.jsdelivr.net' ||
      parsed.hostname === 'unpkg.com' ||
      /\.(css|js|mjs|png|jpe?g|webp|avif|svg|gif|ico|woff2?|ttf|otf)(\?|$)/i.test(
        parsed.pathname
      )
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function classifyAssetFolder(urlStr, contentType = '') {
  const ct = contentType.toLowerCase();
  const cleanPath = urlStr.split('?')[0].split('#')[0].toLowerCase();
  if (cleanPath.endsWith('.css') || ct.includes('text/css')) return 'css';
  if (
    cleanPath.endsWith('.js') ||
    cleanPath.endsWith('.mjs') ||
    ct.includes('javascript')
  ) {
    return 'js';
  }
  if (
    /\.(woff2?|ttf|otf|eot)$/i.test(cleanPath) ||
    ct.includes('font/') ||
    ct.includes('application/font')
  ) {
    return 'fonts';
  }
  return 'images';
}

function sanitizeFilename(urlStr, contentType = '') {
  const parsed = new URL(urlStr);
  let base = path.posix.basename(parsed.pathname) || 'asset';
  try {
    base = decodeURIComponent(base);
  } catch {
    // keep original
  }
  base = base.replace(/[^a-zA-Z0-9._-]/g, '_');
  if (base.length > 90) {
    const ext = path.posix.extname(base);
    base = base.slice(0, 90 - ext.length) + ext;
  }
  if (!path.posix.extname(base)) {
    const mime = contentType.split(';')[0].trim().toLowerCase();
    base += EXT_FROM_MIME[mime] || '';
  }
  return `${shortHash(urlStr)}-${base}`;
}

async function fetchWithRetry(url, options = {}, attempts = 3) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        ...options,
        headers: {
          'User-Agent': USER_AGENT,
          ...(options.headers || {}),
        },
      });
      if (res.status >= 500 || res.status === 429) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      return res;
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, 300 * (i + 1)));
    }
  }
  throw lastError;
}

async function runPool(items, concurrency, worker) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length > 0) {
      const item = queue.shift();
      if (item !== undefined) {
        await worker(item);
      }
    }
  });
  await Promise.all(workers);
}

function extractInternalRoutes(html) {
  const routes = new Set();
  const hrefRegex = /href\s*=\s*["']([^"']+)["']/gi;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const route = normalizeRoute(match[1]);
    if (route) routes.add(route);
  }
  return routes;
}

function extractAssetUrlsFromText(text) {
  const found = new Set();
  // Match any https:// URL up to whitespace or quote/paren/angle-bracket
  const rx = /https:\/\/[^\s"'<>()\\`]+/g;
  let match;
  while ((match = rx.exec(text)) !== null) {
    let url = match[0].replace(/&amp;/g, '&').replace(/[;,]+$/, '');
    if (shouldDownloadAsset(url)) {
      found.add(url);
    }
  }
  return found;
}

async function buildGoogleFontsLocalCss() {
  const cssUrl = 'https://fonts.googleapis.com/css?family=Archivo:300,400,500,600,700,800&display=swap';
  const res = await fetchWithRetry(cssUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch Google Fonts CSS: HTTP ${res.status}`);
  }
  let css = await res.text();
  const fontUrls = new Set();
  const urlRx = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g;
  let match;
  while ((match = urlRx.exec(css)) !== null) {
    fontUrls.add(match[1]);
  }

  const fontMap = new Map();
  await runPool([...fontUrls], 6, async (fontUrl) => {
    const fontRes = await fetchWithRetry(fontUrl);
    if (!fontRes.ok) {
      throw new Error(`Failed to download font ${fontUrl}: HTTP ${fontRes.status}`);
    }
    const buf = Buffer.from(await fontRes.arrayBuffer());
    const ct = fontRes.headers.get('content-type') || 'font/woff2';
    const fileName = sanitizeFilename(fontUrl, ct);
    const localRel = `/assets/fonts/${fileName}`;
    await fs.writeFile(path.join(ASSETS_DIR, 'fonts', fileName), buf);
    fontMap.set(fontUrl, localRel);
  });

  for (const [remote, local] of fontMap.entries()) {
    css = css.split(remote).join(local);
  }
  await fs.writeFile(path.join(ASSETS_DIR, 'css', 'fonts-archivo.css'), css, 'utf8');
  return { fontCount: fontMap.size };
}

function rewriteHtml(html, assetMap) {
  let out = html;

  // Remove Webflow validation review snippet
  out = out.replace(/<script>\s*window\.__WF_REVIEW_BRIDGE\s*=[\s\S]*?<\/script>\s*/gi, '');
  out = out.replace(
    /<script[^>]+validation-worker\.createsomething\.workers\.dev[^>]*><\/script>\s*/gi,
    ''
  );

  // Remove external preconnect links and Google WebFont loader; inject local fonts CSS
  out = out.replace(
    /<link[^>]+href=["']https:\/\/(?:cdn\.prod\.website-files\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)["'][^>]*rel=["']preconnect["'][^>]*\/?>\s*/gi,
    ''
  );
  out = out.replace(
    /<link[^>]+rel=["']preconnect["'][^>]*href=["']https:\/\/(?:cdn\.prod\.website-files\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)["'][^>]*\/?>\s*/gi,
    ''
  );
  out = out.replace(
    /<script[^>]+ajax\.googleapis\.com\/ajax\/libs\/webfont[^>]*><\/script>\s*/gi,
    ''
  );
  out = out.replace(
    /<script[^>]*>\s*WebFont\.load\(\{[\s\S]*?\}\);\s*<\/script>\s*/gi,
    '<link href="/assets/css/fonts-archivo.css" rel="stylesheet" type="text/css"/>\n'
  );

  // Strip integrity/crossorigin attributes on localized link and script tags
  out = out.replace(
    /(<(?:link|script)\b[^>]*?\b(?:href|src)=["']https:\/\/(?:cdn\.prod\.website-files\.com|d3e54v103j8qbb\.cloudfront\.net|cdn\.jsdelivr\.net|unpkg\.com)[^"']*["'][^>]*?)(\s+integrity=["'][^"']*["'])([^>]*>)/gi,
    '$1$3'
  );
  out = out.replace(
    /(<(?:link|script)\b[^>]*?\b(?:href|src)=["']https:\/\/(?:cdn\.prod\.website-files\.com|d3e54v103j8qbb\.cloudfront\.net|cdn\.jsdelivr\.net|unpkg\.com)[^"']*["'][^>]*?)(\s+crossorigin=["'][^"']*["'])([^>]*>)/gi,
    '$1$3'
  );

  // Rewrite all downloaded external asset URLs (longest first so prefix URLs don't collide)
  const sortedEntries = [...assetMap.entries()].sort((a, b) => b[0].length - a[0].length);
  for (const [remoteUrl, localPath] of sortedEntries) {
    if (out.includes(remoteUrl)) {
      out = out.split(remoteUrl).join(localPath);
    }
    const escaped = remoteUrl.replace(/&/g, '&amp;');
    if (escaped !== remoteUrl && out.includes(escaped)) {
      out = out.split(escaped).join(localPath);
    }
  }

  // Rewrite absolute internal links back to relative root paths
  out = out.replace(/https:\/\/halden-saas-template\.webflow\.io\//g, '/');
  out = out.replace(/https:\/\/halden-saas-template\.webflow\.io/g, '/');

  // Inject local form handler before </body>
  if (!out.includes('/assets/js/local-forms.js')) {
    out = out.replace(
      /<\/body>/i,
      '<script src="/assets/js/local-forms.js" defer></script></body>'
    );
  }

  return out;
}

async function main() {
  for (const dir of ['css', 'js', 'images', 'fonts']) {
    await fs.mkdir(path.join(ASSETS_DIR, dir), { recursive: true });
  }

  console.log('1/4 Downloading Archivo Google Fonts locally...');
  const { fontCount } = await buildGoogleFontsLocalCss();
  console.log(`    Downloaded ${fontCount} Archivo woff2 font files.`);

  console.log('2/4 Crawling pages from', BASE_ORIGIN);
  const visited = new Set();
  const queue = [...SEED_ROUTES];
  const pages = new Map();
  const failedRoutes = [];

  while (queue.length > 0) {
    const batch = [];
    while (queue.length > 0 && batch.length < 8) {
      const route = queue.shift();
      if (!visited.has(route)) {
        visited.add(route);
        batch.push(route);
      }
    }
    if (batch.length === 0) break;

    await Promise.all(
      batch.map(async (route) => {
        const url = `${BASE_ORIGIN}${route}`;
        try {
          const res = await fetchWithRetry(url);
          if (!res.ok) {
            failedRoutes.push({ route, status: res.status });
            return;
          }
          const ct = res.headers.get('content-type') || '';
          if (!ct.includes('text/html')) return;
          const html = await res.text();
          pages.set(route, html);

          for (const discovered of extractInternalRoutes(html)) {
            if (!visited.has(discovered)) {
              queue.push(discovered);
            }
          }
        } catch (err) {
          failedRoutes.push({ route, error: err.message });
        }
      })
    );
  }

  // Also grab 404 page
  let notFoundHtml = null;
  try {
    const res404 = await fetchWithRetry(`${BASE_ORIGIN}/__nonexistent_404_check__`);
    notFoundHtml = await res404.text();
  } catch {
    // optional
  }

  console.log(`    Fetched ${pages.size} HTML pages (${failedRoutes.length} skipped/non-200).`);
  if (failedRoutes.length > 0) {
    console.log('    Non-200 routes:', failedRoutes);
  }

  console.log('3/4 Collecting & downloading all external assets...');
  const assetQueue = new Set();
  for (const html of pages.values()) {
    for (const url of extractAssetUrlsFromText(html)) {
      assetQueue.add(url);
    }
  }
  if (notFoundHtml) {
    for (const url of extractAssetUrlsFromText(notFoundHtml)) {
      assetQueue.add(url);
    }
  }

  const assetMap = new Map();
  const failedAssets = [];
  const cssToProcess = [];

  const downloadOneAsset = async (assetUrl) => {
    if (assetMap.has(assetUrl)) return;
    try {
      const res = await fetchWithRetry(assetUrl);
      if (!res.ok) {
        failedAssets.push({ url: assetUrl, status: res.status });
        return;
      }
      const ct = res.headers.get('content-type') || '';
      const folder = classifyAssetFolder(assetUrl, ct);
      const fileName = sanitizeFilename(assetUrl, ct);
      const localRel = `/assets/${folder}/${fileName}`;
      const localAbs = path.join(ASSETS_DIR, folder, fileName);

      if (folder === 'css') {
        const cssText = await res.text();
        await fs.writeFile(localAbs, cssText, 'utf8');
        assetMap.set(assetUrl, localRel);
        cssToProcess.push({ localAbs, cssText, originUrl: assetUrl });
      } else {
        const buf = Buffer.from(await res.arrayBuffer());
        await fs.writeFile(localAbs, buf);
        assetMap.set(assetUrl, localRel);
      }
    } catch (err) {
      failedAssets.push({ url: assetUrl, error: err.message });
    }
  };

  await runPool([...assetQueue], 8, downloadOneAsset);

  // Parse downloaded CSS files for any nested url(...) assets
  const nestedAssetUrls = new Set();
  for (const { cssText, originUrl } of cssToProcess) {
    const urlRx = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi;
    let m;
    while ((m = urlRx.exec(cssText)) !== null) {
      const rawRef = m[1];
      if (rawRef.startsWith('data:') || rawRef.startsWith('#')) continue;
      let resolved;
      try {
        resolved = new URL(rawRef, originUrl).href;
      } catch {
        continue;
      }
      if (!assetMap.has(resolved) && (resolved.startsWith('http://') || resolved.startsWith('https://'))) {
        nestedAssetUrls.add(resolved);
      }
    }
  }

  if (nestedAssetUrls.size > 0) {
    await runPool([...nestedAssetUrls], 8, downloadOneAsset);
  }

  // Rewrite nested URLs inside downloaded CSS files
  for (const { localAbs, cssText, originUrl } of cssToProcess) {
    let rewrittenCss = cssText.replace(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi, (full, rawRef) => {
      if (rawRef.startsWith('data:') || rawRef.startsWith('#')) return full;
      try {
        const resolved = new URL(rawRef, originUrl).href;
        const local = assetMap.get(resolved);
        if (local) return `url("${local}")`;
      } catch {
        // leave as-is
      }
      return full;
    });
    await fs.writeFile(localAbs, rewrittenCss, 'utf8');
  }

  console.log(`    Downloaded ${assetMap.size} assets (${failedAssets.length} failed).`);
  if (failedAssets.length > 0) {
    console.log('    Failed assets:', failedAssets);
  }

  console.log('4/4 Rewriting and writing HTML pages to public/...');
  for (const [route, html] of pages.entries()) {
    const rewritten = rewriteHtml(html, assetMap);
    const outPath =
      route === '/'
        ? path.join(PUBLIC_DIR, 'index.html')
        : path.join(PUBLIC_DIR, route.slice(1), 'index.html');
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, rewritten, 'utf8');
  }

  if (notFoundHtml) {
    const rewritten404 = rewriteHtml(notFoundHtml, assetMap);
    await fs.writeFile(path.join(PUBLIC_DIR, '404.html'), rewritten404, 'utf8');
  }

  console.log('Mirror complete!');
  console.log(`  Pages written: ${pages.size}${notFoundHtml ? ' (+ 404.html)' : ''}`);
  console.log(`  Assets written: ${assetMap.size + fontCount + 1}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
