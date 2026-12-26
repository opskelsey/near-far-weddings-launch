import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SiteHeader() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const home = pathname === '/';
  const localInquiry = home || pathname === '/about' || pathname === '/custom-events';
  const inquiryHash = pathname === '/custom-events' ? 'contact' : 'inquire';
  const close = () => setMenuOpen(false);
  function links(mobile: boolean) {
    const arrow = mobile ? <ArrowRight size={16} /> : null;
    return <>
      {home ? <a href="#offerings" onClick={close}>Wedding Services{arrow}</a> : <Link to="/" hash="offerings" onClick={close}>Wedding Services{arrow}</Link>}
      <Link to="/about" aria-current={pathname === '/about' ? 'page' : undefined} onClick={close}>About{arrow}</Link>
      <Link to="/blog" aria-current={pathname.startsWith('/blog') ? 'page' : undefined} onClick={close}>Blog{arrow}</Link>
      {localInquiry ? <a href={`#${inquiryHash}`} className={mobile ? undefined : 'nav-cta'} onClick={close}>Let’s begin <ArrowRight size={16} /></a> : <Link to="/" hash="inquire" className={mobile ? undefined : 'nav-cta'} onClick={close}>Let’s begin <ArrowRight size={16} /></Link>}
    </>;
  }
  return <><div className="site-header-space" aria-hidden="true" /><div className="wedding-site shared-navigation">
    <header className="site-header shared-header" data-ready={ready}>
      {home ? <a href="#top" className="wordmark" aria-label="Marshall & Rose Events home" onClick={close}>MARSHALL <span>&</span> ROSE<small>E V E N T S</small></a> : <Link to="/" className="wordmark" aria-label="Marshall & Rose Events home" onClick={close}>MARSHALL <span>&</span> ROSE<small>E V E N T S</small></Link>}
      <nav className="desktop-nav" aria-label="Main navigation">{links(false)}</nav>
      <Button className="mobile-menu" variant="ghost" size="icon" aria-expanded={menuOpen} aria-controls="site-mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      {menuOpen && <nav id="site-mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{links(true)}</nav>}
    </header>
  </div></>;
}
