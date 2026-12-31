import { Link } from '@tanstack/react-router';
import { ArrowUp, Instagram } from 'lucide-react';
import { INSTAGRAM_URL } from '@/lib/wedding-offerings';
export function SiteFooter() {
  return <footer className="rd-footer"><div className="rd-footer-main"><div className="rd-footer-blurb"><Link to="/" className="wordmark">MARSHALL <span>&amp;</span> ROSE<small>E V E N T S</small></Link><p>Marshall and Rose Events provides wedding planning and coordination in Phoenix and Sedona, with travel available.</p><a href="mailto:marshallandroseevents@gmail.com">marshallandroseevents@gmail.com</a><a className="rd-instagram" href={INSTAGRAM_URL} aria-label="Follow @marshallandroseevents on Instagram"><Instagram size={17} /> @marshallandroseevents</a></div><nav aria-label="Footer navigation"><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link><Link to="/blog">Blog</Link></nav></div><div className="rd-footer-bottom"><span>© {new Date().getFullYear()} Marshall &amp; Rose Events</span><a href="#top" aria-label="Back to top"><ArrowUp size={18} /></a></div></footer>;
}
