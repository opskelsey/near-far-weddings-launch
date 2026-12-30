import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { offerings } from '@/lib/wedding-offerings';

const DESCRIPTION = 'Compare Phoenix and Sedona wedding planning services, including planning and coordination from $3,500, month-of coordination for $2,300 and intimate wedding coordination for $1,800.';
const steps = [
  { title: 'We talk', copy: 'You tell me what you have planned, what matters to you, and what you’d like help with.' },
  { title: 'We find the right fit', copy: 'I’ll recommend the service that matches your plans and explain what’s included.' },
  { title: 'We get organized', copy: 'We work through the details, make decisions, and put a timeline in place.' },
  { title: 'You get married', copy: 'I coordinate the moving pieces while you enjoy the day.' },
] as const;

export const Route = createFileRoute('/services')({
  component: ServicesPage,
  head: () => ({ meta: [
    { title: 'Wedding Services in Phoenix & Sedona | Marshall & Rose Events' },
    { name: 'description', content: DESCRIPTION },
    { name: 'robots', content: 'index, follow' },
    { property: 'og:title', content: 'Wedding Services in Phoenix & Sedona | Marshall & Rose Events' },
    { property: 'og:description', content: DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:description', content: DESCRIPTION },
  ] }),
});

function ServicesPage() {
  return <div id="top" className="wedding-site services-page">
    <main>
      <section className="sv-intro hm-wrap" aria-labelledby="services-heading">
        <p className="sv-eyebrow">Services</p>
        <h1 id="services-heading">Wedding planning in Phoenix and Sedona, <em>built around your plans</em></h1>
        <p className="sv-intro-copy">Maybe you want someone beside you from the first budget conversation. Maybe you’ve booked your vendors and need an experienced person to take over the logistics as the wedding gets close. Either way, you can choose the level of support that makes sense for where you are.</p>
        <div className="sv-overview">
          {offerings.map(offering => <a key={offering.id} href={`#${offering.id}`}>
            <span><strong>{offering.details.title}:</strong> {offering.details.summary}</span><ArrowRight size={18} />
          </a>)}
        </div>
      </section>
      {offerings.map((offering, index) => <section key={offering.id} id={offering.id} className={`sv-service${offering.id === 'month-of' ? ' sv-service-olive' : ''}`} aria-labelledby={`${offering.id}-heading`}>
        <div className="hm-wrap sv-service-grid">
          <div className="sv-service-copy">
            <p className="sv-eyebrow">0{index + 1}</p>
            <h2 id={`${offering.id}-heading`}>{offering.details.title}</h2>
            <p className="sv-price">{offering.priceLabel}</p>
            <p>{offering.details.description}</p>
          </div>
          <ul className="sv-inclusions">
            {offering.details.inclusions.map(inclusion => <li key={inclusion}>{inclusion}</li>)}
          </ul>
        </div>
      </section>)}
      <section className="sv-process" aria-labelledby="expect-heading">
        <div className="hm-wrap">
          <p className="sv-eyebrow">What to Expect</p>
          <h2 id="expect-heading">From first conversation <em>to wedding day</em></h2>
          <ol className="sv-steps">
            {steps.map((step, index) => <li key={step.title}>
              <span className="sv-step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{step.title}</h3><p>{step.copy}</p>
            </li>)}
          </ol>
        </div>
      </section>
      <section className="sv-invitation" aria-labelledby="invitation-heading">
        <div className="hm-wrap">
          <p className="sv-eyebrow">Invitation</p>
          <h2 id="invitation-heading">Not sure which service <em>makes sense?</em></h2>
          <p>Tell me where you are in the planning process and what kind of help you’re looking for.</p>
          <div className="sv-actions">
            <Link to="/contact" className="hm-link">Ask about your date <ArrowRight size={16} /></Link>
            <a href="https://calendly.com/marshall-kelseyrose/30min" className="hm-link" target="_blank" rel="noopener noreferrer">Schedule a consultation <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="hm-footer">
      <div className="hm-footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div>
    </footer>
  </div>;
}
