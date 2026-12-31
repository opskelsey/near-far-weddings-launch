import { describe, expect, it } from 'vitest';
import { parseBlogPost, publishedPosts } from '@/lib/blog-schema';
import { blogPosts, loadBlogPost } from '@/lib/blog';
import { Route as BlogRoute } from '@/routes/blog.index';
import { Route as ArticleRoute } from '@/routes/blog.$slug';

const source = (extra = '') => `---\ntitle: "Planning your celebration"\nexcerpt: "A practical introduction."\ndate: "2026-12-26"\nimage: "/blog/images/wedding-details.jpg"\nimageAlt: "Wedding bouquet"\n${extra}\n---\n\n## The first step\n\nStart here.`;

describe('GitHub Markdown blog', () => {
  it('turns the filename into the article slug and separates metadata from Markdown', () => {
    const post = parseBlogPost(source(), 'phoenix-month-of-coordination');
    expect(post.meta.slug).toBe('phoenix-month-of-coordination');
    expect(post.meta.title).toBe('Planning your celebration');
    expect(post.body).toBe('## The first step\n\nStart here.');
  });
  it('hides drafts and sorts published posts newest first', () => {
    const old = parseBlogPost(source().replace('2026-12-26', '2026-12-24'), 'older').meta;
    const draft = parseBlogPost(source('draft: true'), 'draft').meta;
    const newest = parseBlogPost(source(), 'newest').meta;
    expect(publishedPosts([old, draft, newest]).map(post => post.slug)).toEqual(['newest', 'older']);
  });
  it('requires a real date, image folder, alt text, and valid filename', () => {
    expect(() => parseBlogPost(source().replace('2026-12-26', '2026-02-30'), 'post')).toThrow();
    expect(() => parseBlogPost(source().replace('/blog/images/wedding-details.jpg', '/other/image.jpg'), 'post')).toThrow();
    expect(() => parseBlogPost(source().replace('"Wedding bouquet"', '""'), 'post')).toThrow();
    expect(() => parseBlogPost(source(), 'Wrong Filename')).toThrow();
  });
  it('loads the existing published article directly by slug', async () => {
    expect(blogPosts.some(post => post.slug === 'where-to-start-wedding-planning')).toBe(true);
    const post = await loadBlogPost('where-to-start-wedding-planning');
    expect(post.body).toContain('You just got engaged');
    expect(post.image).toBe('/blog/images/engagement-ring-rose.jpg');
  });
  it('returns not found for an unknown article instead of a blank page', async () => {
    await expect(loadBlogPost('missing-post')).rejects.toMatchObject({ isNotFound: true });
  });
  it('allows Google to index the landing page and published articles', async () => {
    type Head = { meta?: { name?: string; property?: string; content?: string }[]; scripts?: { children?: string }[] };
    const landing = BlogRoute.options.head!({} as never) as Head;
    const post = await loadBlogPost('where-to-start-wedding-planning');
    const article = ArticleRoute.options.head!({ loaderData: { post, origin: 'https://example.com' } } as never) as Head;
    expect(landing.meta?.find(meta => meta.name === 'robots')?.content).toBe('index, follow, max-image-preview:large');
    expect(article.meta?.find(meta => meta.name === 'robots')?.content).toBe('index, follow, max-image-preview:large');
    expect(article.meta?.find(meta => meta.property === 'og:image')?.content).toBe('https://example.com/blog/images/engagement-ring-rose.jpg');
    expect(JSON.parse(article.scripts?.[0]?.children ?? '{}')['@type']).toBe('BlogPosting');
    const missing = ArticleRoute.options.head!({} as never) as Head;
    expect(missing.meta?.find(meta => meta.name === 'robots')?.content).toBe('noindex, follow');
  });
});
