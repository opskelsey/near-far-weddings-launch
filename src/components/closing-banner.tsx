import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import rose from '@/assets/rose-detail.jpg';
export function ClosingBanner({ about = false }: { about?: boolean }) {
 return <section className="rd-closing"><img src={rose} alt="" width={1440} height={1920} loading="lazy" /><h2>{about ? 'I can’t wait to hear about your celebration.' : 'Bring your people together. I’ll handle the rest.'}</h2><div className="rd-actions"><Link to="/contact" className="rd-link">Start your inquiry <ArrowRight size={15} /></Link>{about && <Link to="/services" className="rd-link">Explore wedding services <ArrowRight size={15} /></Link>}</div></section>;
}
