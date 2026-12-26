import { notFound } from '@tanstack/react-router';
import { parseBlogPost, publishedPosts, type BlogPostMeta } from './blog-schema';

const metadata = import.meta.glob<BlogPostMeta>(['/content/blog/*.md', '!/content/blog/README.md'], { eager: true, query: '?blog-meta', import: 'default' });
const articles = import.meta.glob<string>(['/content/blog/*.md', '!/content/blog/README.md'], { query: '?raw', import: 'default' });
export const blogPosts = publishedPosts(Object.values(metadata));
export async function loadBlogPost(slug: string) {
  const post = blogPosts.find(post => post.slug === slug);
  const load = articles[`/content/blog/${slug}.md`];
  if (!post || !load) throw notFound();
  const { body } = parseBlogPost(await load(), slug);
  return { ...post, body };
}
