// Server-side entry used only at build time (scripts/prerender.mjs) to turn
// each page into plain HTML, so visitors and Google get the text immediately.
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { getPageSEO, SITE_URL } from './utils/page-seo';
import { BLOG_POSTS } from './utils/blog';

export { getPageSEO, SITE_URL };

export const blogSlugs = () => BLOG_POSTS.map((p) => p.slug);

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return new Response(prelude).text();
}
