// Blog posts live as Markdown files in src/content/blog/<slug>.md.
// The file name is the post's web address: blog/<slug>.
//
// Each file starts with a small header ("front matter"), for example:
//
// ---
// title: Why Dental Claims Get Denied (and How to Fix It)
// description: One or two sentences for Google, under 155 characters.
// date: 2026-12-28
// author: Claim IQ Team
// image: https://.../cover.webp      (optional)
// imageAlt: Dental office manager reviewing claims   (optional)
// ---
//
// A "## Frequently Asked Questions" section with "### Question" headings is
// turned into FAQ data that Google and AI search tools can read.

import { marked } from 'marked';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  image?: string;
  imageAlt?: string;
  html: string;
  faq: FAQItem[];
  readMinutes: number;
}

const files = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const parseFrontMatter = (raw: string) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, string>, body: raw };
  const data: Record<string, string> = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':');
    if (i === -1) return;
    const key = line.slice(0, i).trim();
    const value = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    if (key) data[key] = value;
  });
  return { data, body: match[2] };
};

const stripMarkdown = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const extractFAQ = (body: string): FAQItem[] => {
  const section = body.split(/^##\s+(?:Frequently Asked Questions|FAQs?)\s*$/im)[1];
  if (!section) return [];
  const untilNextH2 = section.split(/^##\s+/m)[0];
  return untilNextH2
    .split(/^###\s+/m)
    .slice(1)
    .map((block) => {
      const [question, ...rest] = block.split(/\r?\n/);
      return { question: stripMarkdown(question), answer: stripMarkdown(rest.join(' ')) };
    })
    .filter((item) => item.question && item.answer);
};

const toPost = (path: string, raw: string): BlogPost => {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  const { data, body } = parseFrontMatter(raw);
  const words = stripMarkdown(body).split(' ').length;
  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    date: data.date || '',
    author: data.author || 'Claim IQ Team',
    image: data.image || undefined,
    imageAlt: data.imageAlt || data.title,
    html: marked.parse(body, { async: false }) as string,
    faq: extractFAQ(body),
    readMinutes: Math.max(1, Math.round(words / 225)),
  };
};

const today = new Date().toISOString().slice(0, 10);

// Posts dated in the future stay hidden until that day.
export const BLOG_POSTS: BlogPost[] = Object.entries(files)
  .map(([path, raw]) => toPost(path, raw))
  .filter((post) => !post.date || post.date <= today)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
  date
    ? new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';
