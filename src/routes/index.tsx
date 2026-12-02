import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from 'react';
import { ArrowRight, ArrowUp, Check, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IntakeSection } from '@/components/intake-section';
import { offerings } from '@/lib/wedding-offerings';
import hero from '@/assets/hero-meadow.jpg';
import headshot from '@/assets/kelsey-marshall.jpg';
import { getRequestOrigin } from '@/lib/origin.functions';

const OG_IMAGE_ALT = 'A bride and groom standing close together in a green meadow, looking toward hazy mountains in warm evening light';

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({ meta: [
    ...(loaderData?.origin ? [
      { property: 'og:image', content: `${loaderData.origin}/og-image.jpg` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { name: 'twitter:image', content: `${loaderData.origin}/og-image.jpg` },
      { name: 'twitter:image:alt', content: OG_IMAGE_ALT },
    ] : []),
    { title: 'Phoenix Wedding Planner & Month-Of Coordinator | Arizona & Beyond' },
    { name: 'description', content: 'Wedding planning & month-of coordination based in Phoenix, Arizona. An experienced planner who can take the weight off your shoulders.' },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: 'og:title', content: 'Phoenix Wedding Planner & Month-Of Coordinator | Arizona & Beyond' },
    { property: 'og:description', content: 'Wedding planning & month-of coordination based in Phoenix, Arizona. An experienced planner who can take the weight off your shoulders.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: "Marshall & Rose Events" },
    { property: 'og:locale', content: "en_US" },
    { name: 'twitter:card', content: 'summary_large_image' },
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
          image: `${loaderData.origin}/og-image.jpg`,
          description: 'Wedding planning & month-of coordination based in Phoenix, Arizona. An experienced planner who can take the weight off your shoulders.',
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

function Star({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`celestial-star ${className}`}>✦</span>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState('Not sure yet');

  function inquire(selectedService: string) {
    setService(selectedService);
    document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div id="top" className="wedding-site">
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="Marshall & Rose Events home">MARSHALL <span>&</span> ROSE<small>E V E N T S</small></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#offerings">Wedding Services</a>
          <Link to="/custom-events">Custom Events</Link>
          <Link to="/about">About</Link>
          <Button asChild variant="outline" className="nav-cta"><a href="#inquire">Let’s begin <ArrowRight /></a></Button>
        </nav>
        <Button className="mobile-menu" variant="ghost" size="icon" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#offerings" onClick={() => setMenuOpen(false)}>Wedding Services<ArrowRight size={16} /></a>
          <Link to="/custom-events" onClick={() => setMenuOpen(false)}>Custom Events<ArrowRight size={16} /></Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About<ArrowRight size={16} /></Link>
          <a href="#inquire" onClick={() => setMenuOpen(false)}>Let’s begin<ArrowRight size={16} /></a>
        </nav>}
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-media">
            <img src={hero} alt="A bride and groom standing close together in a green meadow, looking toward hazy mountains in warm evening light" className="hero-image" width={1920} height={1280} fetchPriority="high" />
          </div>
          <div className="hero-inner">
            <h1 id="hero-heading">Wedding Planning<br />& Month-Of Coordination</h1>
            <p className="hero-copy">Considerate planning that honors your priorities, lifts the weight off your shoulders, and lets you feel cared for every step of the way. Serving the Greater Phoenix area and beyond.</p>
          </div>
        </section>

        <section className="welcome section-space" aria-labelledby="welcome-heading">
          <div className="ornament"><span /><Star /><span /></div>
          <h2 id="welcome-heading">Hello, and <em>congratulations!</em></h2>
          <div className="welcome-copy"><p>Planning a wedding should feel magical, deeply personal, and full of good things to come. If it feels more like a pile of Post-Its, spreadsheets, and opinions, I’m here to help.</p></div>

        </section>

        <section className="fit section-space" aria-labelledby="fit-heading">
          <div className="fit-inner"><h2 id="fit-heading"><em>This might be for you if…</em></h2><ul><li><span className="fit-star" aria-hidden="true">✦</span><span>You want to focus on the things <em>you</em> care about rather than follow every wedding tradition.</span></li><li><span className="fit-star" aria-hidden="true">✦</span><span>You want to celebrate with the people you love.</span></li><li><span className="fit-star" aria-hidden="true">✦</span><span>You want your wedding to feel personal, intimate, and a little unconventional.</span></li><li><span className="fit-star" aria-hidden="true">✦</span><span>You have a Pinterest board, 47 browser tabs, and approximately zero idea what comes next.</span></li><li><span className="fit-star" aria-hidden="true">✦</span><span>You want an experienced planner in your corner taking the logistical weight off your shoulders.</span></li></ul><p className="fit-close">If that sounds like you, you’re in the right place.</p></div>
        </section>

        <section id="about" className="about section-space" aria-labelledby="about-heading">
          <div className="about-inner"><div className="headshot-wrap"><img src={headshot} alt="Kelsey Marshall among snow-covered evergreen trees" width={768} height={1152} loading="lazy" /><div className="headshot-caption" aria-hidden="true"><Star /></div></div>
          <div className="about-copy"><h2 id="about-heading">Nice to meet you,<br />I’m <em>Kelsey.</em></h2><p>I’m a <strong>lifelong organizer, wanderlusty traveler, and believer that the little details are what make people feel cared for.</strong> I've spent more than a decade managing complex events, projects, creative teams, and budgets. Now I use that experience to make wedding planning feel less overwhelming.</p><p>I believe exceptional wedding planning starts with trust, respect, and a genuine understanding of the people behind the celebration.</p><p>With me, you can rest easy knowing that the details are being handled, the people around you are being respected, and your experience is always at the heart of what I do.</p><p>Based in the Phoenix area and serving couples across the Valley, Sedona, and beyond.</p><Button asChild variant="outline" className="about-more-link"><Link to="/about">Get to know me <ArrowRight /></Link></Button></div></div>
        </section>

        <section id="offerings" className="offerings section-space" aria-labelledby="offerings-heading">
          <div className="ornament"><span /><Star /><span /></div>
          <div className="section-heading"><h2 id="offerings-heading">Ways We Can <em>Work Together</em></h2></div>
          <div className="offerings-grid">
            {offerings.map((offering, index) => <article key={offering.id} className="offering"><span className="offering-number" aria-hidden="true">0{index + 1}</span><div className="offering-body">
              <div className="offering-title"><h3>{offering.name}</h3><p className="offering-price">{offering.priceLabel}</p></div>
              {'tagline' in offering && <p className="offering-tagline">{offering.tagline}</p>}
              <div className="offering-copy">{offering.copy.map(p => <p key={p}>{p}</p>)}</div>
              {'timing' in offering && <p className="offering-timing">{offering.timing}</p>}
              {'groups' in offering ? <>
                <p className="includes-label">{offering.includesLabel}</p>
                <div className="offering-groups">{offering.groups.map(group => <div key={group.title} className="offering-group">
                  <h4>{group.title}</h4>
                  <p className="offering-group-intro">{group.intro}</p>
                  <ul>{group.items.map(item => <li key={item}><Check size={13} /><span>{item}</span></li>)}</ul>
                </div>)}</div>
                <p className="offering-note">{offering.footnote}</p>
              </> : <>
                <p className="includes-label">Includes:</p>
                <ul>{offering.includes.map(item => <li key={item}><Check size={13} /><span>{item}</span></li>)}</ul>
              </>}
              <div className="offering-action"><Button variant="link" onClick={() => inquire(offering.service)}>Inquire <ArrowRight /></Button></div>
            </div></article>)}
          </div>
        </section>


        {/* <section id="kind-words" className="kind-words section-space" aria-labelledby="kind-heading"><div className="ornament"><span /><Star /><span /></div><h2 id="kind-heading">Kind <em>Words</em></h2><div className="testimonials-grid">{[{ quote: 'Kelsey kept our timeline on track when nothing was going to plan, and we never once felt rushed or forgotten. The day felt like ours from start to finish.', name: 'Jenna R.', state: 'WI' }, { quote: 'She handled every vendor detail we would have fumbled and arrived with a plan for things we never thought to ask about. We actually got to be guests at our own wedding.', name: 'Marcus T.', state: 'AZ' }, { quote: 'Every question I had got an answer, and nothing fell through the cracks, not even the small stuff. Our families still talk about how smoothly the day ran.', name: 'Priya S.', state: 'MI' }].map(({ quote, name, state }) => <figure key={name}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{quote}</blockquote><figcaption>{name} <span aria-hidden="true">·</span> {state}</figcaption></figure>)}</div></section> */}

        <IntakeSection service={service} onServiceChange={setService} />
      </main>

      <footer className="site-footer"><div className="footer-contact"><p className="footer-location">Arizona-rooted, travel bag ready.</p><Star /></div><div className="footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div></footer>
    </div>
  );
}
