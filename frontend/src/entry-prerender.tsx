// Server-side entry used only at build time (scripts/prerender.mjs) to turn
// each page into plain HTML, so visitors and Google get the text immediately.
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { getPageSEO, SITE_URL } from './utils/page-seo';
import { BLOG_POSTS, getPost } from './utils/blog';
import { SITE_NAME } from './utils/page-seo';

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

// Structured data for blog posts, written into the page at build time. The ids
// match the ones the blog page uses, so the browser replaces them, never doubles them.
export function blogJsonLd(url: string): { id: string; data: object }[] {
  if (!url.startsWith('/blog/')) return [];
  const post = getPost(url.slice('/blog/'.length));
  if (!post) return [];
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const out: { id: string; data: object }[] = [
    {
      id: 'article',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { '@type': 'Organization', name: post.author },
        publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        mainEntityOfPage: pageUrl,
        ...(post.image ? { image: post.image } : {}),
      },
    },
  ];
  if (post.faq.length) {
    out.push({
      id: 'faq',
      data: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    });
  }
  return out;
}
