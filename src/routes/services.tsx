import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { offerings } from '@/lib/wedding-offerings';
import { pageMeta } from '@/lib/page-meta';
import { SiteFooter } from '@/components/site-footer';
import table from '@/assets/tablescape.jpg';
import rose from '@/assets/rose-detail.jpg';
import reception from '@/assets/reception-flowers.jpg';
import fireplace from '@/assets/fireplace-flowers.jpg';
import receptionTable from '@/assets/reception-table-candles.jpg';

const servicePhotos = {
  'full-service': { src: reception, alt: 'Autumn wedding flowers with brass candlesticks' },
  'month-of': { src: fireplace, alt: 'Wedding fireplace decorated with flowers and candles' },
  intimate: { src: receptionTable, alt: 'Candlelit wedding reception table with eucalyptus garland and amber glassware' },
};
const planningSteps = [
  { title: 'We talk', copy: 'You tell me what you have planned, what matters to you, and what you’d like help with.' },
  { title: 'We find the right fit', copy: 'I’ll recommend the service that matches your plans and explain what’s included.' },
  { title: 'We get organized', copy: 'We work through the details, make decisions, and put a timeline in place.' },
  { title: 'You get married!', copy: 'I coordinate the moving pieces while you enjoy the day, fully present.' },
];
export const Route = createFileRoute('/services')({ component: ServicesPage, head: () => pageMeta('Wedding Planning Services | Marshall & Rose Events', 'Compare Phoenix and Sedona wedding planning services, including planning and coordination from $3,500, month-of coordination for $2,300 and intimate wedding coordination for $1,800.') });
function ServicesPage() { return <div id="top" className="wedding-site redesign services-redesign"><main><section className="rd-section rd-split rd-services-opening"><div className="rd-copy"><h1>Wedding planning in Phoenix and Sedona, built around your priorities</h1><p>Maybe you want someone beside you from the first budget conversation. Maybe you’ve booked your vendors and need an experienced person to take over the logistics as the wedding gets close. Either way, you can choose the level of support that makes sense for where you are.</p><ul className="rd-service-overview"><li><span className="rd-label">PLANNING AND COORDINATION</span>Support from the early decisions through the wedding day</li><li><span className="rd-label">Month-of Coordination</span>execution for the plans you’ve already made</li><li><span className="rd-label">Intimate Wedding Coordination</span>focused support for smaller, straightforward celebrations</li></ul></div><img className="rd-tall-photo" src={table} alt="Candlelit wedding tablescape" width={1280} height={1920} fetchPriority="high" /></section><section className="rd-package-list" aria-label="Wedding services">{offerings.map(item => <article className="rd-package" key={item.id} aria-label={item.name}><img className="rd-package-photo" src={servicePhotos[item.id].src} alt={servicePhotos[item.id].alt} width={1280} height={1920} loading="lazy" /><div className="rd-package-content"><h2>{item.name}</h2><p className="rd-label">{item.priceLabel}</p><p>{item.description}</p><ul>{item.inclusions.map(line => <li key={line}>{line}</li>)}</ul></div></article>)}</section><section className="rd-section rd-service-process"><h2>From first conversation to wedding day</h2><div className="rd-timeline"><svg className="rd-timeline-wave" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path d="M 125 28 C 205 0, 295 56, 375 28 S 545 0, 625 28 S 795 56, 875 28" /></svg><ol className="rd-timeline-steps">{planningSteps.map((step, index) => <li key={step.title}><span className="rd-timeline-number">{String(index + 1).padStart(2, '0')}</span><svg className="rd-timeline-mobile-wave" viewBox="0 0 56 200" preserveAspectRatio="none" aria-hidden="true"><path d="M 28 0 C -8 65, 64 135, 28 200" /></svg><div><h3>{step.title}</h3><p>{step.copy}</p></div></li>)}</ol></div></section><section className="rd-service-invite"><img src={rose} alt="" width={1440} height={1920} loading="lazy" /><h2>Not sure which service you need?</h2><p>Tell me where you are in the planning process and what kind of help you’re looking for.</p><div className="rd-actions"><Link to="/contact" className="rd-link">Ask about your date <ArrowRight size={15} /></Link></div></section></main><SiteFooter /></div>; }
