import { Link, useParams } from 'react-router-dom';
import Breadcrumb from '../../components/breadcrumb/breadcrumb';
import JsonLd from '../../components/json-ld/json-ld';
import NotFoundPage from '../404';
import { formatDate, getPost } from '../../utils/blog';
import { SITE_NAME, SITE_URL } from '../../utils/page-seo';
import './blog.css';

const BlogPostPage = () => {
  const { slug = '' } = useParams();
  const post = getPost(slug);

  if (!post) return <NotFoundPage />;

  const url = `${SITE_URL}/blog/${post.slug}`;
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: url,
    ...(post.image ? { image: post.image } : {}),
  };
  const faqData = post.faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
    : null;

  return (
    <>
      <JsonLd id="article" data={articleData} />
      {faqData && <JsonLd id="faq" data={faqData} />}

      <Breadcrumb
        items={[
          { path: '/', label: 'Home' },
          { path: '/blog', label: 'Blog' },
          { label: post.title },
        ]}
      />

      <article className="blog-post">
        <header className="blog-post-header">
          <p className="blog-meta">
            {formatDate(post.date)} · {post.readMinutes} min read · {post.author}
          </p>
          <h1>{post.title}</h1>
          {post.description && <p className="blog-post-lead">{post.description}</p>}
        </header>

        {post.image && (
          <img className="blog-post-image" src={post.image} alt={post.imageAlt} />
        )}

        <div className="blog-post-content" dangerouslySetInnerHTML={{ __html: post.html }} />

        <aside className="blog-post-cta">
          <h2>Want fewer denials and faster insurance payments?</h2>
          <p>
            Claim IQ handles dental insurance billing, verification and claims follow-up for
            practices nationwide.
          </p>
          <Link to="/contact-us" className="blog-cta-button">
            Schedule Your Free Consultation
          </Link>
        </aside>

        <p className="blog-back">
          <Link to="/blog">← All articles</Link>
        </p>
      </article>
    </>
  );
};

export default BlogPostPage;
