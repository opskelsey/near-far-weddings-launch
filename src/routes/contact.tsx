import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { IntakeSection } from '@/components/intake-section';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/contact')({
  component: ContactPage,
  head: () => ({ meta: [
    { title: 'Contact | Marshall & Rose Events' },
    { name: 'description', content: 'Tell Kelsey about your wedding day and the planning or coordination services that interest you.' },
    { name: 'robots', content: 'noindex, follow' },
    { property: 'og:title', content: 'Contact | Marshall & Rose Events' },
    { property: 'og:description', content: 'Tell Kelsey about your wedding day and the planning or coordination services that interest you.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
});

function ContactPage() {
  const [service, setService] = useState('Not sure yet');
  return <div id="top" className="wedding-site contact-page">
    <main><IntakeSection service={service} onServiceChange={setService} /></main>
    <footer className="hm-footer">
      <div className="hm-footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div>
    </footer>
  </div>;
}