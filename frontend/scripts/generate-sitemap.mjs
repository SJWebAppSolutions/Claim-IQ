// Builds public/sitemap.xml from the site's pages and the blog posts in
// src/content/blog. Runs automatically before every build (npm run build).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://claimiqconsulting.com';
const today = new Date().toISOString().slice(0, 10);

const pages = [
  ['/', '1.0'],
  ['/services', '0.9'],
  ['/services/insurance-verification', '0.8'],
  ['/services/dental-insurance-billing', '0.8'],
  ['/services/claims-posting', '0.8'],
  ['/services/merchant-processing', '0.8'],
  ['/terms-of-use', '0.3'],
  ['/accessibility', '0.3'],
  ['/about-us', '0.8'],
  ['/contact-us', '0.7'],
  ['/refer-practice', '0.6'],
  ['/privacy-policy', '0.3'],
];

const blogDir = join(root, 'src/content/blog');
const posts = readdirSync(blogDir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const raw = readFileSync(join(blogDir, file), 'utf8');
    const date = raw.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1] || today;
    return { path: `/blog/${file.replace(/\.md$/, '')}`, date };
  })
  .filter((post) => post.date <= today);

const entries = pages.map(([path, priority]) => ({ path, priority, date: today }));
if (posts.length) {
  entries.push({ path: '/blog', priority: '0.8', date: posts.map((p) => p.date).sort().pop() });
  posts.forEach((post) => entries.push({ path: post.path, priority: '0.7', date: post.date }));
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${SITE_URL}${e.path}</loc>
    <lastmod>${e.date}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${entries.length} URLs (${posts.length} blog posts)`);
