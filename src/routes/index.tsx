import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IntakeSection } from '@/components/intake-section';
import { offerings } from '@/lib/wedding-offerings';
import hero from '@/assets/vow-to-wander-elopements.jpg';
import headshot from '@/assets/kelsey-marshall.jpg';
import { getRequestOrigin } from '@/lib/origin.functions';

const OG_IMAGE_ALT = 'Close-up of a bride’s hands, engagement ring, lace gown, and warm-toned bouquet';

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
          image: `${loaderData.origin}/wedding-hands-share.jpg`,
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

function Index() {
  const [service, setService] = useState('Not sure yet');

  function inquire(selectedService: string) {
    setService(selectedService);
    document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div id="top" className="wedding-site home">


      <main>
        <section className="hm-hero" aria-labelledby="hero-heading">
          <div className="hm-hero-text">
            <p className="hm-hero-eyebrow">FOR THE MOMENTS WORTH SAVORING</p>
            <h1 id="hero-heading">Be a guest of honor at your{"\u00a0"}<br /><em>own wedding</em></h1>
            <p className="hm-hero-copy">Wedding planning and coordination in Phoenix and Sedona – with the organization for a seamless day, and space for the joy of bringing your favorite people together.</p>
            <div className="hm-hero-actions">
              <Button asChild className="hm-pill"><a href="#inquire">Check your wedding date <ArrowUpRight /></a></Button>
              <a href="#offerings" className="hm-link">Explore wedding services <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="hm-hero-media">
            <div className="hm-arch"><img src={hero} alt="Close-up of a bride’s hands, engagement ring, lace gown, and warm-toned bouquet" width={1280} height={1920} fetchPriority="high" /></div>
            <p className="hm-photo-caption">Photo courtesy of Vow to Wander Elopements</p>
          </div>
        </section>

        <section className="hm-fit" aria-labelledby="fit-heading">
          <div className="hm-wrap hm-fit-inner">
            <div className="hm-fit-vision">
              <p className="hm-fit-philosophy">Make room for what matters</p>
            </div>
            <div className="hm-fit-checklist">
              <p className="hm-fit-reality">Your wedding is about more than just throwing a party. It’s a chance to gather the people you love most, celebrate your relationship, and make a day that showcases the real you. You should be on the dance floor, catching up with friends and enjoying the moments you’ve been looking forward to—not wondering whether the florist arrived or the dinner service is running late.<br />That’s where I come in. I keep track of the details, stay in touch with your vendors, and make decisions when the plan needs adjusting. I’ll champion your vision, give you practical guidance, and make sure the people who are a part of your wedding know what they need to know.</p>
              <h2 id="fit-heading">This might be for you if…</h2>
              <ul>
                <li><span className="fit-star" aria-hidden="true">✦</span><span>You want to focus on the things <em>you</em> care about rather than follow every wedding tradition.</span></li>
                <li><span className="fit-star" aria-hidden="true">✦</span><span>You want to celebrate with the people you love.</span></li>
                <li><span className="fit-star" aria-hidden="true">✦</span><span>You want your wedding to feel personal, intimate, and a little unconventional.</span></li>
                <li><span className="fit-star" aria-hidden="true">✦</span><span>You have a Pinterest board, 47 browser tabs, and approximately zero idea what comes next.</span></li>
                <li><span className="fit-star" aria-hidden="true">✦</span><span>You want an experienced planner in your corner taking the logistical weight off your shoulders.</span></li>
              </ul>
              <p className="hm-fit-close">If that sounds like you, you’re in the right place.</p>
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
                <div className="hm-card-action"><button type="button" className="hm-link" onClick={() => inquire(offering.service)}>Inquire <ArrowUpRight size={15} /></button></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="about" className="hm-about" aria-labelledby="about-heading">
          <div className="hm-wrap hm-about-inner">
            <div className="hm-arch"><img src={headshot} alt="Kelsey Marshall among snow-covered evergreen trees" width={768} height={1152} loading="eager" /></div>
            <div className="hm-about-copy"><p className="hm-section-eyebrow">02 / THE GIRL WITH THE PLAN</p><h2 id="about-heading">Nice to meet you,<br />I’m <em>Kelsey.</em></h2><p>I’m a <strong>lifelong organizer, wanderlusty traveler, and believer that the little details are what make people feel cared for.</strong> I've spent more than a decade managing complex events, projects, creative teams, and budgets. Now I use that experience to make wedding planning feel less overwhelming.</p><p>I believe exceptional wedding planning starts with trust, respect, and a heartfelt understanding of the people behind the celebration.</p><p>With me, you can rest easy knowing that the details are being handled, the people around you are being taken care of, and your priorities are always at the center of what I create.</p><p>Based in the Phoenix area and serving couples across the Valley, Sedona, and beyond.</p><Link to="/about" className="hm-link">Get to know me <ArrowUpRight size={15} /></Link></div>
          </div>
        </section>

        <IntakeSection service={service} onServiceChange={setService} />
      </main>

      <footer className="hm-footer">
        <div className="hm-footer-row">
          <p className="footer-location">Arizona-rooted, travel bag ready.</p>
        </div>
        <div className="hm-footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div>
      </footer>
    </div>
  );
}
