import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { TestimonialBand } from '@/components/testimonial-band';
import { ClosingBanner } from '@/components/closing-banner';
import { offerings } from '@/lib/wedding-offerings';
import bridesmaids from '@/assets/bridesmaids-getting-ready.jpg';
import ceremonyKiss from '@/assets/celebration-hero.jpg';
import flowers from '@/assets/floral-detail.jpg';
import celebration from '@/assets/celebrating-together.jpg';
import table from '@/assets/tablescape.jpg';
import windowFlowers from '@/assets/window-flowers.jpg';
import headshot from '@/assets/kelsey-marshall.jpg';
import { getRequestOrigin } from '@/lib/origin.functions';

const DESCRIPTION = 'Phoenix wedding planner serving Sedona, too. Marshall and Rose Events offers wedding planning and coordination with thoughtful guidance and hands-on logistics. Inquire about your date.';
const SHARE_IMAGE = { path: '/wedding-celebration-share.jpg', alt: 'Newlyweds kissing surrounded by their celebrating wedding guests', width: '1200', height: '630' };

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({ meta: [
    ...(loaderData?.origin ? [
      { property: 'og:image', content: `${loaderData.origin}${SHARE_IMAGE.path}` },
      { property: 'og:image:width', content: SHARE_IMAGE.width },
      { property: 'og:image:height', content: SHARE_IMAGE.height },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:alt', content: SHARE_IMAGE.alt },
      { name: 'twitter:image', content: `${loaderData.origin}${SHARE_IMAGE.path}` },
      { name: 'twitter:image:alt', content: SHARE_IMAGE.alt },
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
          image: `${loaderData.origin}${SHARE_IMAGE.path}`,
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
 return <div id="top" className="wedding-site redesign home-redesign"><main>
 <section className="rd-hero" aria-labelledby="hero-heading"><img src={ceremonyKiss} alt="Newlyweds kissing at the end of their ceremony surrounded by cheering guests" width={1280} height={1920} fetchPriority="high" /><div className="rd-hero-content"><h1 id="hero-heading">Be a <em>guest of honor</em> at your own wedding.</h1><p>Wedding planning and coordination in Phoenix and Sedona – with the organization for a seamless day, and the joy of bringing your favorite people together.</p><Link to="/services" className="rd-link">Explore wedding services <ArrowRight size={15} /></Link></div></section>
 <section className="rd-section rd-split rd-matters" aria-labelledby="matters-heading"><div className="rd-copy"><h2 id="matters-heading">Make room for what <em>matters.</em></h2><p>Your wedding is about more than just throwing a party. It’s a chance to gather the people you love most, celebrate your relationship, and make a day that showcases the real you. You should be on the dance floor, popping bottles with friends, and enjoying the moments you’ve been looking forward to—not wondering whether the florist arrived or the dinner service is running late.</p><p>That’s where I come in. I keep track of the details, stay in touch with your vendors, and keep the day running from start to finish. I’ll champion your vision, give you practical guidance, and make sure the people who are a part of your wedding know what they need to know.</p><Link to="/contact" className="rd-link">Check your date <ArrowRight size={15} /></Link></div><div className="rd-overlap rd-matters-photos"><img src={flowers} alt="Candlelight and warm floral wedding arrangements" width={1280} height={1920} loading="lazy" /><img src={celebration} alt="Newlyweds celebrating with friends and family" width={1920} height={1280} loading="lazy" /></div></section>
 <section id="offerings" className="rd-section rd-split rd-services-preview" aria-labelledby="offerings-heading"><img className="rd-tall-photo" src={table} alt="Wedding tablescape with candles, flowers, and golden glassware" width={1280} height={1920} loading="lazy" /><div className="rd-copy"><h2 id="offerings-heading">Ways we can <em>work together</em></h2>{offerings.map(item => <article className="rd-service-summary" key={item.id}><h3>{item.name}</h3><p>{item.summary} <em>// {item.priceLabel}</em></p></article>)}<Link to="/services" className="rd-link">Compare services <ArrowRight size={15} /></Link></div></section>
 <section id="about" className="rd-section rd-split rd-introduction" aria-labelledby="about-heading"><div className="rd-copy"><h2 id="about-heading">Nice to meet you! <em>I’m Kelsey.</em></h2><p>I’m an adventure-loving natural organizer who genuinely likes making complicated things easier. I’ve managed everything from a charity fundraiser to 10,000-person tech keynotes and skydiving world records.</p><p>Those experiences taught me how to keep a lot of moving pieces on track without making the people in the room feel the pressure. I bring that same focus and a lot of care to my couples. (I’m also a wife, a mother, and a dog lover!)</p><Link to="/about" className="rd-link">Get to know me <ArrowRight size={15} /></Link></div><div className="rd-overlap rd-kelsey-photos"><img src={windowFlowers} alt="Colorful wedding flowers beside a sunlit window" width={1280} height={1920} loading="lazy" /><img src={headshot} alt="Kelsey Marshall among snow-covered evergreen trees" width={768} height={1152} loading="lazy" /></div></section>
 <section className="rd-section rd-split rd-process" aria-labelledby="process-heading"><img className="rd-tall-photo" src={bridesmaids} alt="Bride and her bridesmaids sitting together in floral robes and smiling" width={1920} height={1378} loading="lazy" /><div className="rd-copy"><h2 id="process-heading">Good planning makes room for the <em>good stuff.</em></h2><div className="rd-step"><h3>We start with a conversation</h3><p>We talk about what you’re planning, what matters to you, and where you’d like a hand.</p></div><div className="rd-step"><h3>Create a practical plan</h3><p>I turn your priorities into clear next steps, a realistic timeline, and a plan your vendors can follow.</p></div><div className="rd-step"><h3>Take care of the details</h3><p>I coordinate the team, keep an eye on the schedule, and handle the inevitable little surprises.</p></div></div></section>
 <TestimonialBand /><ClosingBanner /></main><SiteFooter /></div>;
}
