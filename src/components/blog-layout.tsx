import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site-footer';

export function BlogLayout({ children }: { children: ReactNode }) {
  return <div id="top" className="wedding-site blog-page redesign">
    <main>{children}</main>
    <SiteFooter />
  </div>;
}
