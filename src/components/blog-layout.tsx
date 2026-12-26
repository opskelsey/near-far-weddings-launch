import type { ReactNode } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BlogLayout({ children }: { children: ReactNode }) {
  return <div id="top" className="wedding-site blog-page">
    <main>{children}</main>
    <footer className="hm-footer">
      <div className="hm-footer-row"><p className="footer-location">Arizona-rooted, travel bag ready.</p></div>
      <div className="hm-footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div>
    </footer>
  </div>;
}
