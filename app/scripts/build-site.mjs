// Compile the static Three Worlds site. Vercel also serves api/activity.mjs.
import assert from 'node:assert/strict';
import { pages, works } from '../site/public/counts.js';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { studioTitle, studioDescription, studioSchema, studioUrl } from '../src/studio-offers.ts';

process.chdir(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
assert.equal(studioUrl, 'https://boldtake.studio/', 'Check VITE_SITE_URL before publishing');
const read = file => readFileSync(file, 'utf8');
const preview = process.env.VERCEL_ENV === 'preview';
const index = 'index,follow,max-image-preview:large,max-video-preview:-1';
const share = studioUrl + 'assets/boldtake-og-wide.jpg';
const esc = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const graph = structuredClone(studioSchema);
const org = graph['@graph'].find(e => e['@type'] === 'Organization');
org.logo = studioUrl + 'icon-512.png';
org.alternateName = 'BOLDTAKE Studio';
org.sameAs = ['https://www.instagram.com/boldtake.studio/'];
const head = `<title>${esc(studioTitle)}</title>
    <meta name="description" content="${esc(studioDescription)}">
    <link rel="canonical" href="${studioUrl}">
    <meta property="og:url" content="${studioUrl}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="uk_UA">
    <meta property="og:site_name" content="BOLDTAKE">
    <meta property="og:title" content="${esc(studioTitle)}">
    <meta property="og:description" content="${esc(studioDescription)}">
    <meta property="og:image" content="${share}">
    <meta property="og:image:width" content="1600">
    <meta property="og:image:height" content="838">
    <meta property="og:image:alt" content="BOLDTAKE — рекламна студія">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(studioTitle)}">
    <meta name="twitter:description" content="${esc(studioDescription)}">
    <meta name="twitter:image" content="${share}">
    <script type="application/ld+json">${JSON.stringify(graph).replaceAll("<", "\\u003c")}</script>`;

assert(existsSync('site/public/index.html'));
rmSync('dist', { force: true, recursive: true });
cpSync('site/public', 'dist', { recursive: true });
await import('../site/qa/build-pages.cjs');
mkdirSync('dist/assets', { recursive: true });
for (const file of ['icon-192.png', 'icon-512.png', 'icon-maskable.png', 'site.webmanifest',
  'favicon-16.png', 'favicon-32.png', 'assets/boldtake-og-wide.jpg', 'assets/opening-perfume.webp']) {
  cpSync('public/' + file, 'dist/' + file);
}
writeFileSync('dist/robots.txt', preview
  ? 'User-agent: *\nDisallow: /\n'
  : 'User-agent: *\nAllow: /\n\nSitemap: ' + studioUrl + 'sitemap.xml\n');
const sitemap = read('dist/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(new Set(urls).size, urls.length);
assert.deepEqual(new Set(urls), new Set(pages.map(p => new URL(p, studioUrl).href)));
assert.equal((sitemap.match(/<video:video>/g) || []).length, works.length);
for (const url of urls) {
  assert(url.startsWith(studioUrl) && url.endsWith('/'), url);
  const file = 'dist' + new URL(url).pathname + 'index.html';
  const html = read(file).replace('<!-- SITE_METADATA -->', () => head)
    .replace('</head>', '<link rel="icon" sizes="192x192" type="image/png" href="/icon-192.png">\n<link rel="manifest" href="/site.webmanifest">\n</head>');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, file);
  assert(!html.includes('SINGLE_OFFERS'), file);
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    const link = new URL(href, studioUrl);
    if (link.pathname.startsWith("/media/")) assert(existsSync("dist" + link.pathname), href);
    else assert(urls.includes(studioUrl.slice(0, -1) + link.pathname), file + " " + href);
  }
  if (html.includes('data-work="')) {
    const video = html.match(/data-work="([^"]+)" src="([^"]+)" poster="([^"]+)"/);
    assert(video && works.includes(video[1]), file);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
    const item = data['@graph'].find(v => v['@type'] === 'VideoObject');
    assert(item?.uploadDate && item.mainEntityOfPage === url, file);
    assert.equal(item.contentUrl, new URL(video[2], studioUrl).href);
    assert.equal(item.thumbnailUrl, new URL(video[3], studioUrl).href);
  }
  assert(html.includes('rel="canonical" href="' + url + '"'), url);
  assert(html.includes(index) && !/noindex|vercel\.app|SITE_METADATA|\/atelier\/|marque\.(css|js)/i.test(html), file);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)) JSON.parse(json);
  writeFileSync(file, preview ? html.replace(index, 'noindex,nofollow,noarchive') : html);
}
for (const [, url] of sitemap.matchAll(/<video:(?:content|thumbnail)_loc>([^<]+)</g)) {
  assert(url.startsWith(studioUrl) && existsSync('dist' + new URL(url).pathname), url);
}
for (const file of readdirSync('dist')) assert(!/^(atelier|marque[.])/.test(file));
console.log(preview ? 'Preview, robots blocked' : 'Indexable release', studioUrl);
