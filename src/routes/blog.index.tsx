import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { blogPosts } from '@/lib/blog';
import { formatBlogDate } from '@/lib/blog-schema';
import { BlogLayout } from '@/components/blog-layout';
import { getRequestOrigin } from '@/lib/origin.functions';
import { blogImageSrcSet } from '@/lib/blog-images';

export const Route = createFileRoute('/blog/')({
  component: BlogIndex,
  loader: async () => ({ origin: await getRequestOrigin() }),
  errorComponent: () => <BlogLayout><section className="blog-wrap blog-intro"><h1>The blog didn’t load</h1><p>Please refresh and try again.</p></section></BlogLayout>,
  notFoundComponent: () => <BlogLayout><section className="blog-wrap blog-intro"><h1>Page not found</h1><Link to="/blog">Back to the blog</Link></section></BlogLayout>,
  head: ({ loaderData }) => ({ meta: [
    { title: 'Wedding Planning Blog | Marshall & Rose Events' },
    { name: 'description', content: 'Wedding planning notes and inspiration from Kelsey Marshall at Marshall & Rose Events.' },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { property: 'og:title', content: 'Wedding Planning Blog | Marshall & Rose Events' },
    { property: 'og:description', content: 'Wedding planning notes and inspiration from Kelsey Marshall at Marshall & Rose Events.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(loaderData?.origin ? [
      { property: 'og:image', content: `${loaderData.origin}/blog/images/oxana-daeva-wedding-journal.jpg` },
      { name: 'twitter:image', content: `${loaderData.origin}/blog/images/oxana-daeva-wedding-journal.jpg` },
      { property: 'og:image:alt', content: 'Apricot flowers resting on a golden velvet journal against a deep green backdrop' },
    ] : []),
  ] }),
});
function BlogIndex() {
  return <BlogLayout>
    <section className="blog-intro blog-wrap">
      <figure className="blog-hero-photo"><div className="hm-arch"><img src="/blog/images/oxana-daeva-wedding-journal.jpg" srcSet={blogImageSrcSet('/blog/images/oxana-daeva-wedding-journal.jpg')} sizes="(max-width: 700px) 100vw, 430px" alt="Apricot flowers resting on a golden velvet journal against a deep green backdrop" width={1920} height={1440} fetchPriority="high" /></div></figure>
      <div className="blog-hero-copy"><h1>The <em>Blog</em></h1><p>Tips, guides, and practical advice for creating your seamless and special wedding day.</p></div>
    </section>
    <section className="blog-list-band" aria-label="Blog articles">
      <div className="blog-wrap blog-grid">
        {blogPosts.map((post, index) => <article className="blog-card" key={post.slug}>
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="blog-card-image" aria-label={`Read ${post.title}`}><img src={post.image} srcSet={blogImageSrcSet(post.image)} sizes="(max-width: 700px) 100vw, 33vw" alt={post.imageAlt} width={1200} height={800} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority="auto" /></Link>
          <div className="blog-card-copy">
            <p className="blog-eyebrow">{post.category}</p>
            <h2><Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link></h2>
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <p>{post.excerpt}</p>
            <Link to="/blog/$slug" params={{ slug: post.slug }} className="blog-read-link">Read article <ArrowUpRight size={16} /></Link>
          </div>
        </article>)}
        {!blogPosts.length && <p>Articles are coming soon.</p>}
      </div>
    </section>
  </BlogLayout>;
}
