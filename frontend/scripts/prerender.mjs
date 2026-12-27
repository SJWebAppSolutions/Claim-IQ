// Runs after `vite build`: writes a ready-made HTML file for every page so the
// text, title and canonical link are in the page before any JavaScript runs.
// Unknown addresses fall through to dist/404.html, which Vercel serves with a
// real 404 status.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-prerender.js');

const { render, getPageSEO, blogSlugs } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headFor(seo) {
  const tags = [`<title>${esc(seo.title)}</title>`];
  tags.push(`<meta name="description" content="${esc(seo.description)}" />`);
  if (seo.robots) tags.push(`<meta name="robots" content="${esc(seo.robots)}" />`);
  if (seo.canonical) {
    tags.push(`<link rel="canonical" href="${esc(seo.canonical)}" />`);
    tags.push(`<meta property="og:url" content="${esc(seo.canonical)}" />`);
  }
  tags.push(`<meta property="og:title" content="${esc(seo.title)}" />`);
  tags.push(`<meta property="og:description" content="${esc(seo.description)}" />`);
  return tags.join('\n    ');
}

function page(html, seo) {
  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<meta property="og:(title|description|url)"[^>]*>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/, '');
  out = out.replace('</head>', `    ${headFor(seo)}\n  </head>`);
  return out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

const routes = [
  '/', '/services', '/services/insurance-verification', '/services/dental-insurance-billing',
  '/services/claims-posting', '/services/merchant-processing', '/about-us', '/contact-us',
  '/refer-practice', '/blog', '/privacy-policy', '/terms-of-use', '/accessibility', '/cookie-settings',
  ...blogSlugs().map((s) => `/blog/${s}`),
];

for (const route of routes) {
  const html = await render(route);
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(html, getPageSEO(route)));
  console.log('prerendered', route);
}

// Not-found page: same app, real 404 status from Vercel, kept out of Google.
fs.writeFileSync(path.join(dist, '404.html'), page(await render('/404'), getPageSEO('/404')));
console.log('prerendered 404.html');
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
