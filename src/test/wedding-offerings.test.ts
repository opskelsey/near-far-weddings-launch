import { describe, it, expect } from 'vitest';
import { offerings, INSTAGRAM_URL } from '@/lib/wedding-offerings';

describe('Wedding offering rules', () => {
  it('offers only Month-Of Coordination and Wedding Planning & Management', () => expect(offerings.map(o => o.name)).toEqual(['Month-Of Coordination', 'Wedding Planning & Management']));
  it('keeps the Instagram account link ready for the new handle', () => expect(INSTAGRAM_URL).toBe('https://www.instagram.com/marshallandroseevents'));
  it('prices Month-Of Coordination at $1,800', () => expect(offerings[0].price).toBe(1800));
  it('shows the Month-Of Coordination price as starting at $1,800', () => expect(offerings[0].priceLabel).toBe('Starting at $1,800'));
  it('shows no tagline on any offering', () => expect(offerings.every(o => !('tagline' in o))).toBe(true));
  it('opens the Month-Of Coordination copy with the job description, not the removed sentence', () => {
    expect(offerings[0].copy[0]).toMatch(/^My job is to take the plans you’ve made/);
    expect(offerings[0].copy.join(' ')).not.toMatch(/you don’t need to spend more/i);
  });
  it('lists Month-Of Coordination includes in the requested order', () => {
    expect(offerings[0].includes).toEqual([
      'Custom planning workbook: monthly checklist, personalized budget, and vendor recommendations',
      'Master timeline, managed start to finish',
      'Vendor outreach, final confirmations, and day-of point of contact',
      '10+ hours of on-site support',
      'Setup and teardown oversight: florals, signage, décor, seating, and place cards',
      'Getting-ready support',
      'Ceremony cueing and reception flow, from processional to send-off',
      'Gift, card, and personal item handling',
      'Responsive support from the day you book, plus 2–3 final planning calls',
      'Travel anywhere in the Greater Phoenix area included',
    ]);
  });
  it('lists Wedding Planning includes in the requested order', () => {
    expect(offerings[1].includes).toEqual([
      'Everything in Month-Of Coordination',
      'Vendor sourcing: shortlists matched to your style and budget, plus outreach and booking support',
      'Budget management and payment tracking through your wedding date',
      'Attendance at venue tours, vendor meetings, and tastings',
      'Contract review support: what to look for, questions to ask, and deadlines to track',
      'Guest logistics: invitation and RSVP timeline, seating chart, and signage plan',
      'Arranging travel accommodations',
      'Monthly planning check-ins',
    ]);
  });
  it('prices Wedding Planning & Management at $3,500', () => expect(offerings[1].price).toBe(3500));
  it('shows the Wedding Planning & Management price as starting at $3,500', () => expect(offerings[1].priceLabel).toBe('Starting at $3,500'));
});