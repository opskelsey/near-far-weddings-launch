import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { offerings } from '@/lib/wedding-offerings';
import hero from '@/assets/vow-to-wander-elopements.jpg';
import headshot from '@/assets/kelsey-marshall.jpg';
import { getRequestOrigin } from '@/lib/origin.functions';

const OG_IMAGE_ALT = 'Close-up of a bride’s hands, engagement ring, lace gown, and warm-toned bouquet';
const DESCRIPTION = 'Phoenix wedding planner serving Sedona, too. Marshall and Rose Events offers wedding planning and coordination with thoughtful guidance and hands-on logistics. Inquire about your date.';

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({ meta: [
    ...(loaderData?.origin ? [
      { property: 'og:image', content: `${loaderData.origin}/wedding-hands-share.jpg` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { name: 'twitter:image', content: `${loaderData.origin}/wedding-hands-share.jpg` },
      { name: 'twitter:image:alt', content: OG_IMAGE_ALT },
    ] : []),
    { title: 'Phoenix Wedding Planner & Month-Of Coordinator | Arizona & Beyond' },
    { name: 'description', content: DESCRIPTION },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: 'og:title', content: 'Phoenix Wedding Planner & Month-Of Coordinator | Arizona & Beyond' },
    { property: 'og:description', content: DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: "Marshall & Rose Events" },
    { property: 'og:locale', content: "en_US" },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:description', content: DESCRIPTION },
  ], scripts: loaderData?.origin ? [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${loaderData.origin}/#organization`,
          name: 'Marshall & Rose Events',
          alternateName: 'Marshall and Rose Events',
          url: `${loaderData.origin}/`,
          logo: `${loaderData.origin}/marshall-and-rose-logo.png`,
          image: `${loaderData.origin}/wedding-hands-share.jpg`,
          description: DESCRIPTION,
          founder: { '@type': 'Person', name: 'Kelsey Marshall' },
          areaServed: ['Phoenix', 'Scottsdale', 'Tempe', 'Gilbert', 'Chandler', 'Mesa', 'Casa Grande', 'Apache Junction', 'Queen Creek', 'San Tan Valley', 'Arizona', 'Worldwide'],
        },
        {
          '@type': 'WebSite',
          '@id': `${loaderData.origin}/#website`,
          url: `${loaderData.origin}/`,
          name: 'Marshall & Rose Events',
          publisher: { '@id': `${loaderData.origin}/#organization` },
          inLanguage: 'en-US',
        },
      ],
    }),
  }] : [],
  }),
});

function Index() {
  return (
    <div id="top" className="wedding-site home">


      <main>
        <section className="hm-hero" aria-labelledby="hero-heading">
          <div className="hm-hero-text">
            <p className="hm-hero-eyebrow">FOR THE MOMENTS WORTH SAVORING</p>
            <h1 id="hero-heading">Be a guest of honor at your{"\u00a0"}<em>own wedding</em></h1>
            <p className="hm-hero-copy">Wedding planning and coordination in Phoenix and Sedona{"\u00a0"}– with the organization for a seamless day, and space for the joy of bringing your favorite people together.</p>
            <div className="hm-hero-actions">
              <Link to="/contact" className="hm-link">Check your wedding date <ArrowRight size={16} /></Link>
              <Link to="/services" className="hm-link">Explore wedding services <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="hm-hero-media">
            <div className="hm-arch"><img src={hero} alt="Close-up of a bride’s hands, engagement ring, lace gown, and warm-toned bouquet" width={1280} height={1920} fetchPriority="high" /></div>
            <p className="hm-photo-caption">Photo courtesy of Vow to Wander Elopements</p>
          </div>
        </section>

        <section className="hm-fit" aria-label="Make room for what matters">
          <div className="hm-wrap hm-fit-inner">
            <div className="hm-fit-vision">
              <p className="hm-fit-philosophy">Make room for what matters</p>
            </div>
            <div className="hm-fit-checklist">
              <p className="hm-fit-reality">Your wedding is about more than just throwing a party. It’s a chance to gather the people you love most, celebrate your relationship, and make a day that showcases the real you. You should be on the dance floor, catching up with friends and enjoying the moments you’ve been looking forward to—not wondering whether the florist arrived or the dinner service is running late.<br /><br />That’s where I come in. I keep track of the details, stay in touch with your vendors, and make decisions when the plan needs adjusting. I’ll champion your vision, give you practical guidance, and make sure the people who are a part of your wedding know what they need to know.</p>
            </div>
          </div>
        </section>

        <section id="offerings" className="hm-offerings" aria-labelledby="offerings-heading">
          <div className="hm-wrap">
            <p className="hm-section-eyebrow">01 / SERVICES</p>
            <h2 id="offerings-heading">Ways We Can <em>Work Together</em></h2>
            <div className="hm-cards">
              {offerings.map((offering, index) => <article key={offering.id} className={`hm-card${offering.id === 'month-of' ? ' hm-card-featured' : ''}`}>
                <div className="hm-card-top"><span className="hm-card-top-left"><span aria-hidden="true">0{index + 1}</span>{offering.id === 'month-of' && <span className="hm-card-popular"><span aria-hidden="true">✦</span>Popular option</span>}</span><p className="offering-price">{offering.priceLabel}</p></div>
                <h3>{offering.name}</h3>
                <div className="hm-card-copy">{offering.copy.map(p => <p key={p}>{p}</p>)}</div>
                {offering.note && <p className="hm-card-note">{offering.note}</p>}
              </article>)}
            </div>
            <div className="hm-offerings-action"><Link to="/services" className="hm-link">Compare services <ArrowUpRight size={15} /></Link></div>
          </div>
        </section>

        <section id="about" className="hm-about" aria-labelledby="about-heading">
          <div className="hm-wrap hm-about-inner">
            <div className="hm-arch"><img src={headshot} alt="Kelsey Marshall among snow-covered evergreen trees" width={768} height={1152} loading="eager" /></div>
            <div className="hm-about-copy"><p className="hm-section-eyebrow">02 / THE GIRL WITH THE PLAN</p><h2 id="about-heading">Nice to meet you,<br />I’m <em>Kelsey.</em></h2><p>I’m a <strong>lifelong organizer and wanderlusty traveler who genuinely likes making complicated things easier.</strong> I've spent more than a decade planning complex events, managing projects, directing creative teams, and handling budgets. Now I use that experience to make wedding planning feel less overwhelming.</p><p>I believe exceptional wedding planning starts with trust, respect, and a heartfelt understanding of the people behind the celebration.</p><p>With me, you can rest easy knowing that the details are being handled, the people around you are being taken care of, and your priorities are always at the center of what I create.</p><Link to="/about" className="hm-link">Get to know me <ArrowUpRight size={15} /></Link></div>
          </div>
        </section>

        <section className="hm-planning" aria-labelledby="planning-heading">
          <div className="hm-wrap">
            <h2 id="planning-heading">Good planning makes room for <em>the good stuff</em></h2>
            <div className="hm-planning-steps">
              <div>
                <h3>Start with a conversation</h3>
                <p>We talk about what you’re planning, what matters to you, and where you’d like a hand.</p>
              </div>
              <div>
                <h3>Make a workable plan</h3>
                <p>I turn your priorities into clear next steps, a realistic timeline, and a plan your vendors can follow.</p>
              </div>
              <div>
                <h3>Take care of the details</h3>
                <p>I coordinate the team, keep an eye on the schedule, and handle the inevitable little surprises.</p>
              </div>
            </div>
            <figure className="hm-planning-quote">
              <span className="hm-quote-mark" aria-hidden="true">“</span>
              <blockquote>“Working with Kelsey is great because your brain is free to focus on what you care about. You know the details and problem-solving are handled. She’s excellent at anticipating and solving small issues before they ever reach you.”</blockquote>
              <figcaption>Alex</figcaption>
            </figure>
          </div>
        </section>
        <section className="hm-closing" aria-labelledby="closing-heading">
          <div className="hm-wrap">
            <h2 id="closing-heading">Bring your people together. <em>I’ll help with the rest.</em></h2>
            <p>Tell me your date, where you’re getting married, and what you have in mind.</p>
            <Link to="/contact" className="hm-link">Start your inquiry <ArrowRight size={16} /></Link>
          </div>
        </section>
      </main>

      <footer className="hm-footer">
        <div className="hm-footer-row">
          <p className="hm-footer-description">Marshall and Rose Events provides wedding planning and coordination in Phoenix and Sedona, with travel available. Contact <a href="mailto:marshallandroseevents@gmail.com">marshallandroseevents@gmail.com</a> or follow <a href="https://www.instagram.com/marshallandroseevents/" target="_blank" rel="noopener noreferrer">@marshallandroseevents</a>.</p>
          <nav className="hm-footer-nav" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/services">Wedding Services</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          </nav>
        </div>
        <div className="hm-footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div>
      </footer>
    </div>
  );
}
