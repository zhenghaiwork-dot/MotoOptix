import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const t0 = Date.now();
const project = fileURLToPath(new URL('../', import.meta.url));
const dist = join(project, 'dist');

const htmlFiles = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
await walk(dist);

const errors = [];
const warnings = [];
const pass = (cond, msg) => { if (!cond) errors.push(msg); };

// Single-pass async read of all HTML files in dist/
const pageContents = new Map();
const titles = new Map();
const extractText = (html, pattern) =>
  html.match(pattern)?.[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || '';

const htmlEntries = await Promise.all(
  htmlFiles.map(async (file) => ({
    file,
    rel: relative(dist, file),
    route: '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, ''),
    html: await readFile(file, 'utf8'),
  })),
);

for (const { rel, route, html } of htmlEntries) {
  pageContents.set(route, html);

  // 1. Metadata & broken-link checks (audit-site parity)
  for (const required of [/<title>.+<\/title>/s, /name="description"/, /rel="canonical"/]) {
    if (!required.test(html)) errors.push(`${rel}: missing required head metadata`);
  }
  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = match[1].split(/[?#]/)[0];
    if (!href || href.startsWith('//')) continue;
    const target = href.endsWith('/') ? join(dist, href, 'index.html') : join(dist, href);
    const fallback = join(dist, href, 'index.html');
    if (!existsSync(target) && !existsSync(fallback)) errors.push(`${rel}: broken internal link ${href}`);
  }

  // 2. SEO checks (seo-audit parity)
  const title = extractText(html, /<title>([\s\S]*?)<\/title>/i);
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '';
  const h1s = html.match(/<h1(?:\s[^>]*)?>/gi) || [];
  if (!title) errors.push(`${route}: missing title`);
  if (title.length > 65) warnings.push(`${route}: title is ${title.length} characters`);
  if (description.length < 70 || description.length > 180) warnings.push(`${route}: description is ${description.length} characters`);
  if (h1s.length !== 1) errors.push(`${route}: expected one H1, found ${h1s.length}`);
  for (const marker of ['rel="canonical"', 'property="og:title"', 'property="og:description"', 'property="og:url"', 'property="og:image"', 'name="twitter:card"']) {
    if (!html.includes(marker)) errors.push(`${route}: missing ${marker}`);
  }
  for (const script of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(script[1]); } catch { errors.push(`${route}: invalid JSON-LD`); }
  }
  if (titles.has(title)) errors.push(`${route}: duplicate title also used by ${titles.get(title)}`);
  else titles.set(title, route);
}

// 3. Completion & evidence-gate checks (completion-audit parity)
const [pkgRaw, layout, css, contact, productDetail, siteData, astroCfg, sitemapIdx, htaccess, robotsTxt, llmsTxt, productsJsonRaw] = await Promise.all([
  readFile(join(project, 'package.json'), 'utf8'),
  readFile(join(project, 'src/layouts/BaseLayout.astro'), 'utf8'),
  readFile(join(project, 'src/styles/global.css'), 'utf8'),
  readFile(join(project, 'src/pages/contact.astro'), 'utf8'),
  readFile(join(project, 'src/pages/products/[id].astro'), 'utf8'),
  readFile(join(project, 'src/data/site.ts'), 'utf8'),
  readFile(join(project, 'astro.config.mjs'), 'utf8'),
  readFile(join(dist, 'sitemap-index.xml'), 'utf8'),
  readFile(join(dist, '.htaccess'), 'utf8'),
  readFile(join(dist, 'robots.txt'), 'utf8'),
  readFile(join(dist, 'llms.txt'), 'utf8'),
  readFile(join(dist, 'products.json'), 'utf8'),
]);

const pkg = JSON.parse(pkgRaw);
pass(/^\^?7\./.test(pkg.dependencies.astro), 'Astro dependency is not pinned to major version 7');

const requiredRoutes = [
  '/', '/products/', '/products/screenless-dual-dvr/', '/products/detachable-56-smart-display/', '/products/vision-pro-625/',
  '/products/mini-dvr-d8/', '/products/helmet-dual-camera-c20/', '/products/compact-camera-mt100/',
  '/solutions/', '/solutions/distributors/', '/solutions/installers/', '/solutions/fleets/',
  '/resources/', '/resources/evaluate-motorcycle-dash-cam-supplier/',
  '/resources/what-motorcycle-camera-ip-ratings-prove/',
  '/resources/private-label-without-product-development/',
  '/resources/planning-acc-hardwired-motorcycle-camera-kit/',
  '/how-we-work/', '/private-label/', '/quality/', '/faq/', '/about/', '/contact/', '/privacy/', '/terms/',
  '/inquiry-success/', '/form-error/',
];
for (const r of requiredRoutes) pass(pageContents.has(r), `Missing required route: ${r}`);
pass(existsSync(join(dist, '404.html')), 'Missing 404 page');
pass(existsSync(join(dist, 'og.png')), 'Missing social preview image');
pass(!sitemapIdx.includes('example.com'), 'Sitemap still contains placeholder domain');
pass(htaccess.includes('sitemap.xml'), 'Standard sitemap.xml redirect is missing');
pass(layout.includes('width=device-width'), 'Missing responsive viewport');
pass(css.includes('@media(max-width:900px)') && css.includes('@media(max-width:600px)'), 'Responsive breakpoints missing');
pass(css.includes('clamp(') && css.includes('100vw'), 'Fluid full-width styling primitives missing');
pass(contact.includes('PUBLIC_FORM_ENDPOINT'), 'Form endpoint is not environment-configurable');
pass(contact.includes('privacy_consent') && contact.includes('hp-field'), 'Form consent or spam trap missing');
pass((pageContents.get('/faq/') || '').includes('FAQPage'), 'FAQ structured data missing');
pass((pageContents.get('/resources/evaluate-motorcycle-dash-cam-supplier/') || '').includes('"@type":"Article"'), 'Article structured data missing');
pass((pageContents.get('/') || '').includes('"@type":"Organization"'), 'Organization structured data missing');
pass(!productDetail.includes("'@type': 'Product'"), 'Reference platform incorrectly publishes Product schema');
pass(productDetail.includes("['sample-tested', 'commercially-approved'].includes(product.evidenceStage)"), 'Product schema is not gated by evidence stage');
pass(contact.includes('products.map(item => <option') && contact.includes('inquiry_intent'), 'Contact form missing full product list or inquiry intent');
pass(!/evidenceStage:\s*'commercially-approved'/.test(siteData), 'Reference product appears commercially approved without evidence');
pass(![layout, siteData, astroCfg, contact].join('\n').includes('dashcamsupply.com'), 'Unowned domain is hard-coded in source');

// 4. Zero-leak & AI catalog gate
const forbiddenPatterns = [/1688\.com/i, /alibaba\.com/i, /sourceRefs/i, /sourceModels/i, /¥\s*\d+/, /\bCNY\s*\d+/i];
for (const [label, content] of [['products.json', productsJsonRaw], ['llms.txt', llmsTxt]]) {
  for (const rx of forbiddenPatterns) {
    if (rx.test(content)) errors.push(`${label}: leaked forbidden internal pattern ${rx}`);
  }
}
const productsJson = JSON.parse(productsJsonRaw);
pass(Array.isArray(productsJson.products) && productsJson.products.length >= 12, 'products.json missing expected products');
for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
  pass(robotsTxt.includes(bot), `robots.txt missing AI crawler allow rule for ${bot}`);
}

if (warnings.length) console.warn(`Audit warnings (${warnings.length}):\n- ${warnings.join('\n- ')}`);
if (errors.length) {
  console.error(`Unified audit failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const ms = Date.now() - t0;
console.log(`Unified audit passed in ${ms}ms: ${htmlFiles.length} HTML pages, links, SEO (${warnings.length} warnings), completion gates, AI catalog & zero-leak verified.`);
