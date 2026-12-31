import { createFileRoute, Link, type ErrorComponentProps } from '@tanstack/react-router';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft } from 'lucide-react';
import { loadBlogPost } from '@/lib/blog';
import { formatBlogDate } from '@/lib/blog-schema';
import { getRequestOrigin } from '@/lib/origin.functions';
import { blogImageSrcSet } from '@/lib/blog-images';
import { BlogLayout } from '@/components/blog-layout';

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params }) => ({ post: await loadBlogPost(params.slug), origin: await getRequestOrigin() }),
  component: BlogArticle,
  notFoundComponent: () => <BlogLayout><section className="blog-wrap blog-intro"><h1>Article not found</h1><Link to="/blog">Back to the blog</Link></section></BlogLayout>,
  errorComponent: ({ error }: ErrorComponentProps) => <BlogLayout><section className="blog-wrap blog-intro"><h1>This article didn’t load</h1><p>Please refresh and try again.</p><Link to="/blog">Back to the blog</Link></section></BlogLayout>,
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    const origin = loaderData?.origin;
    const title = post ? `${post.title} | Marshall & Rose Events` : 'Article unavailable | Marshall & Rose Events';
    const description = post?.excerpt ?? 'This article is unavailable.';
    return {
      meta: [
        { title }, { name: 'description', content: description },
        { name: 'robots', content: post ? 'index, follow, max-image-preview:large' : 'noindex, follow' },
        { property: 'og:title', content: title }, { property: 'og:description', content: description },
        { property: 'og:type', content: 'article' }, { name: 'twitter:card', content: 'summary_large_image' },
        ...(post && origin ? [
          { property: 'og:image', content: `${origin}${post.image}` },
          { property: 'og:image:alt', content: post.imageAlt },
          { name: 'twitter:image', content: `${origin}${post.image}` },
          { name: 'twitter:image:alt', content: post.imageAlt },
          { property: 'og:url', content: `${origin}/blog/${post.slug}` },
          { property: 'article:published_time', content: post.date },
        ] : []),
      ],
      scripts: post && origin ? [{ type: 'application/ld+json', children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
        image: `${origin}${post.image}`, datePublished: post.date, ...(post.updated ? { dateModified: post.updated } : {}),
        author: { '@type': 'Person', name: post.author }, publisher: { '@type': 'Organization', name: 'Marshall & Rose Events' },
        mainEntityOfPage: `${origin}/blog/${post.slug}`,
      }).replace(/</g, '\\u003c') }] : [],
    };
  },
});
function BlogArticle() {
  const { post } = Route.useLoaderData();
  return <BlogLayout>
    <article className="blog-article blog-wrap">
      <Link to="/blog" className="blog-back"><ArrowLeft size={16} /> Back to the blog</Link>
      <header className="blog-article-heading">
        <p className="blog-eyebrow">{post.category}</p><h1>{post.title}</h1>
        <p className="blog-byline">By {post.author} <span aria-hidden="true">·</span> <time dateTime={post.date}>{formatBlogDate(post.date)}</time></p>
      </header>
      <img className="blog-cover" src={post.image} srcSet={blogImageSrcSet(post.image)} sizes="(max-width: 700px) 100vw, 1200px" alt={post.imageAlt} width={1200} height={800} fetchPriority="high" />
      <div className="blog-prose"><ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{
        img: ({ node, ...props }) => <img {...props} loading="lazy" />,
        a: ({ node, href, children, ...props }) => {
          if (href === '/#offerings' || href === '/services') return <Link to="/services">{children}</Link>;
          if (href === '/#inquire' || href === '/contact') return <Link to="/contact">{children}</Link>;
          if (href === '/about') return <Link to="/about">{children}</Link>;
          if (href === '/blog') return <Link to="/blog">{children}</Link>;
          if (href?.startsWith('/blog/')) return <Link to="/blog/$slug" params={{ slug: href.slice(6) }}>{children}</Link>;
          return <a {...props} href={href}>{children}</a>;
        },
      }}>{post.body}</ReactMarkdown></div>
    </article>
  </BlogLayout>;
}
