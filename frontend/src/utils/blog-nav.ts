import { BLOG_POSTS } from './blog';

interface NavItem {
  label: string;
  path: string;
}

// The header and footer menus come from the database. Add a "Blog" link
// (before "Contact us") once at least one post is published.
export const withBlogLink = (items?: NavItem[]) => {
  if (!items || BLOG_POSTS.length === 0) return items;
  if (items.some((item) => item?.path?.replace(/\/$/, '') === '/blog')) return items;
  const blog = { label: 'Blog', path: '/blog' };
  const contactIndex = items.findIndex((item) => item?.path?.includes('contact'));
  if (contactIndex === -1) return [...items, blog];
  return [...items.slice(0, contactIndex), blog, ...items.slice(contactIndex)];
};
