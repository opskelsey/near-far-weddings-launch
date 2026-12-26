import { parse } from 'yaml';
import { z } from 'zod';

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}, 'Use a real calendar date (YYYY-MM-DD)');
const schema = z.object({
  title: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  date,
  updated: date.optional(),
  image: z.string().regex(/^\/blog\/images\/[a-zA-Z0-9_/-]+\.(jpg|jpeg|png|webp|avif)$/).refine(value => !value.includes('..')),
  imageAlt: z.string().trim().min(1),
  author: z.string().trim().min(1).default('Kelsey Marshall'),
  category: z.string().trim().min(1).default('Wedding planning'),
  draft: z.boolean().default(false),
});
export type BlogPostMeta = z.infer<typeof schema> & { slug: string };
export function parseBlogPost(source: string, slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Use a lowercase hyphenated article filename');
  const match = source.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/);
  if (!match) throw new Error(`${slug}: start the article with YAML fields between --- lines`);
  const meta = { ...schema.parse(parse(match[1] ?? '')), slug };
  if (meta.updated && meta.updated < meta.date) throw new Error(`${slug}: updated cannot be before date`);
  return { meta, body: (match[2] ?? '').trim() };
}
export function publishedPosts(posts: BlogPostMeta[]) {
  return posts.filter(post => !post.draft).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}
