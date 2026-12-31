import { Link, useRouterState, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SiteHeader() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const navigate = useNavigate();
  const hash = useRouterState({ select: state => state.location.hash });
  useEffect(() => { if (pathname === '/' && hash === 'inquire') void navigate({ to: '/contact', replace: true }); if (pathname === '/' && hash === 'offerings') void navigate({ to: '/services', replace: true }); }, [pathname, hash, navigate]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const home = pathname === '/';
  const close = () => setMenuOpen(false);
  function links(mobile: boolean) {
    const arrow = mobile ? <ArrowRight size={16} /> : null;
    return <>
      <Link to="/" aria-current={home ? 'page' : undefined} onClick={close}>Home{arrow}</Link>
      <Link to="/about" aria-current={pathname === '/about' ? 'page' : undefined} onClick={close}>About{arrow}</Link>
      <Link to="/services" aria-current={pathname === '/services' ? 'page' : undefined} onClick={close}>Services{arrow}</Link>
      <Link to="/contact" aria-current={pathname === '/contact' ? 'page' : undefined} onClick={close}>Contact{arrow}</Link>
      <Link to="/blog" aria-current={pathname.startsWith('/blog') ? 'page' : undefined} onClick={close}>Blog{arrow}</Link>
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
