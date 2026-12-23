import { BLOG_POSTS } from '../../utils/blog';

const blogController = () => {
  const breadcrumb = [
    { path: '/', label: 'Home' },
    { label: 'Blog' },
  ];

  return { breadcrumb, posts: BLOG_POSTS };
};

export default blogController;
