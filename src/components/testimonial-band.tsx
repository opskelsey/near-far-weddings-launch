import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
const quotes = [
 { name: 'Hannah', text: 'Kelsey is a true event-planning aficionado. She’s the full package: creative, attentive, timely, and organized. She never misses a step.' },
 { name: 'Windee', text: 'She is incredibly organized and detail-oriented, and it truly shows in her work. She goes above and beyond to make sure that everything runs smoothly.' },
 { name: 'Alex', text: 'Working with Kelsey is great because your brain is free to focus on what you care about. You know the details and problem-solving are handled.' },
];
export function TestimonialBand() {
 const [index, setIndex] = useState(0);
 const [playing, setPlaying] = useState(false);
 useEffect(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  setPlaying(!preference.matches);
 }, []);
 useEffect(() => {
  if (!playing) return;
  const timer = window.setInterval(() => setIndex(current => (current + 1) % quotes.length), 5000);
  return () => window.clearInterval(timer);
 }, [playing]);
 return <section className="rd-testimonials" aria-label="Kind words"><div className="rd-quote-stage" aria-live="polite">{quotes.map((item, quoteIndex) => <figure key={item.name} aria-hidden={quoteIndex !== index}><blockquote>“{item.text}”</blockquote><figcaption>{item.name}</figcaption></figure>)}</div><div className="rd-quote-controls"><button type="button" aria-label="Previous testimonial" onClick={() => { setPlaying(false); setIndex((index + quotes.length - 1) % quotes.length); }}><ArrowLeft size={17} /></button><span aria-label={`Testimonial ${index + 1} of ${quotes.length}`}>{index + 1} / {quotes.length}</span><button type="button" aria-label="Next testimonial" onClick={() => { setPlaying(false); setIndex((index + 1) % quotes.length); }}><ArrowRight size={17} /></button></div></section>;
}
