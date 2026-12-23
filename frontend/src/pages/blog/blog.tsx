import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/breadcrumb/breadcrumb';
import blogController from './blog-controller';
import { formatDate } from '../../utils/blog';
import './blog.css';

const BlogPage = () => {
  const { breadcrumb, posts } = blogController();

  return (
    <>
      <Breadcrumb items={breadcrumb} />

      <section className="blog-hero">
        <h1>Dental Billing Insights</h1>
        <p>
          Practical guides on dental insurance billing, claim denials, verification and
          getting paid faster, from the Claim IQ team.
        </p>
      </section>

      <section className="blog-list">
        {posts.length === 0 ? (
          <p className="blog-empty">New articles are on the way. Check back soon.</p>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="blog-card">
              {post.image && (
                <Link to={`/blog/${post.slug}`} className="blog-card-image">
                  <img src={post.image} alt={post.imageAlt} loading="lazy" />
                </Link>
              )}
              <div className="blog-card-body">
                <p className="blog-meta">
                  {formatDate(post.date)} · {post.readMinutes} min read
                </p>
                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="blog-card-desc">{post.description}</p>
                <Link to={`/blog/${post.slug}`} className="blog-read-more">
                  Read article →
                </Link>
              </div>
            </article>
          ))
        )}
      </section>
    </>
  );
};
export default BlogPage;
