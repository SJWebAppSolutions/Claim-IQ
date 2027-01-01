// Page titles and descriptions for search engines, kept in code so they can be
// updated without touching the database. Keep titles under ~60 characters and
// descriptions under ~155 characters so Google shows them in full.

import { BLOG_POSTS, getPost } from './blog';

export const SITE_URL = 'https://claimiqconsulting.com';
export const SITE_NAME = 'Claim IQ';

export interface PageSEO {
  title: string;
  description: string;
  robots?: string;
}

export const PAGE_SEO: Record<string, PageSEO> = {
  '/': {
    title: 'Dental Billing Services Nationwide | Claim IQ',
    description:
      'Outsourced dental insurance billing, verification, claims posting and merchant processing for dental practices nationwide. Book a free consultation.',
  },
  '/pricing': {
    title: 'Dental Billing Pricing | Claim IQ',
    description:
      'Flat monthly pricing per office: insurance verification from $750 and claims & collections from $1,000. Custom pricing for higher volumes.',
  },
  '/about-us': {
    title: 'About Claim IQ | Dental Revenue Cycle Experts',
    description:
      'Claim IQ helps dental practices nationwide get paid faster with expert insurance billing, verification and revenue cycle management.',
  },
  '/services': {
    title: 'Dental Billing, Verification & Claims Posting | Claim IQ',
    description:
      'Dental insurance billing, CDT coding, claim submission, denial appeals, verification, payment posting and merchant processing for dental practices.',
  },
  '/services/insurance-verification': {
    title: 'Dental Insurance Verification Services | Claim IQ',
    description:
      'Eligibility and full breakdown verification for general and specialty dental practices, completed ahead of appointments in your practice software.',
  },
  '/services/dental-insurance-billing': {
    title: 'Dental Insurance Billing & Claims Submission | Claim IQ',
    description:
      'Clean claim submission, follow-up and denial appeals for dental practices nationwide, handled inside the practice management software you already use.',
  },
  '/services/claims-posting': {
    title: 'Dental Claims & Payment Posting | Claim IQ',
    description:
      'Accurate insurance payment posting, typically within 24–48 hours, so your ledgers, patient balances and reports stay current.',
  },
  '/services/merchant-processing': {
    title: 'Dental Merchant Processing with Payroc | Claim IQ',
    description:
      'Card processing for dental practices through our partner Payroc. Request a free rate review of your current statement.',
  },
  '/services/oral-surgery-billing': {
    title: 'Oral Surgery Billing & Verification | Claim IQ',
    description:
      'Outsourced oral surgery billing: benefits verified before surgery, complete claims with X-rays and narratives, follow-up, appeals and fast payment posting.',
  },
  '/services/dso-group-practices': {
    title: 'Dental Billing for DSOs & Group Practices | Claim IQ',
    description:
      'Consistent outsourced dental billing for DSOs and multi-location groups: verification, claims, follow-up and posting inside each office\'s software.',
  },
  '/contact-us': {
    title: 'Contact Claim IQ | Free Dental Billing Consultation',
    description:
      'Schedule a free consultation with Claim IQ. Call 943-294-7296 or send us a message to learn how we can reduce denials and speed up insurance payments.',
  },
  '/refer-practice': {
    title: 'Refer a Dental Practice | Claim IQ',
    description:
      'Know a dental practice struggling with insurance billing? Refer them to Claim IQ for expert billing, insurance verification and claims management.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Claim IQ',
    description:
      'How Claim IQ collects, uses and protects the information you submit through our website.',
  },
  '/terms-of-use': {
    title: 'Terms of Use | Claim IQ',
    description: 'The terms that govern your use of the Claim IQ website, claimiqconsulting.com.',
  },
  '/accessibility': {
    title: 'Accessibility Statement | Claim IQ',
    description: 'Claim IQ aims to meet WCAG 2.1 Level AA. Tell us if any part of our website is hard to use and we will help.',
  },
  '/cookie-settings': {
    title: 'Cookie Settings | Claim IQ',
    description: 'Choose which optional analytics and advertising cookies Claim IQ can use on this website.',
    robots: 'noindex, follow',
  },
    '/blog': {
    title: 'Dental Billing Blog | Claim IQ',
    description:
      'Guides on dental insurance billing, claim denials, insurance verification, CDT codes and revenue cycle management from the Claim IQ team.',
  },
};

export const NOT_FOUND_SEO: PageSEO = {
  title: 'Page Not Found | Claim IQ',
  description: 'The page you are looking for does not exist.',
  robots: 'noindex, follow',
};

export const getPageSEO = (pathname: string): PageSEO & { canonical?: string } => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path.startsWith('/blog/')) {
    const post = getPost(path.slice('/blog/'.length));
    if (!post) return NOT_FOUND_SEO;
    return {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.description,
      canonical: `${SITE_URL}${path}`,
    };
  }
  const page = PAGE_SEO[path];
  if (!page) return NOT_FOUND_SEO;
  // Keep the blog out of search results until it has at least one post.
  if (path === '/blog' && BLOG_POSTS.length === 0) {
    return { ...page, robots: 'noindex, follow', canonical: `${SITE_URL}/blog` };
  }
  return { ...page, canonical: `${SITE_URL}${path === '/' ? '/' : path}` };
};
