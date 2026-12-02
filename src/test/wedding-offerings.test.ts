import { describe, it, expect } from 'vitest';
import { offerings, INSTAGRAM_URL } from '@/lib/wedding-offerings';

describe('Wedding offering rules', () => {
  it('offers only Month-Of Coordination and Wedding Planning & Management', () => expect(offerings.map(o => o.name)).toEqual(['Month-Of Coordination', 'Wedding Planning & Management']));
  it('keeps the Instagram account link ready for the new handle', () => expect(INSTAGRAM_URL).toBe('https://www.instagram.com/marshallandroseevents'));
  it('prices Month-Of Coordination at $1,800', () => expect(offerings[0].price).toBe(1800));
  it('shows the Month-Of Coordination price as starting at $1,800', () => expect(offerings[0].priceLabel).toBe('Starting at $1,800'));
  it('leads Month-Of Coordination with Kelsey’s headline and two paragraphs', () => {
    expect(offerings[0].tagline).toBe('You’ve made the plans. We’ll make them happen.');
    expect(offerings[0].copy).toHaveLength(2);
    expect(offerings[0].copy[0]).toMatch(/^You’ve found your venue, booked your vendors/);
    expect(offerings[0].copy[1]).toMatch(/^We’ll step in six weeks before your wedding/);
    expect(offerings[0].timing).toBe('Starting six weeks before your wedding');
  });
  it('groups Month-Of Coordination inclusions into Kelsey’s four categories', () => {
    expect(offerings[0].groups.map(g => [g.title, g.items.length])).toEqual([
      ['01. Final planning & organization', 8],
      ['02. Vendor coordination', 6],
      ['03. Wedding-day management', 8],
      ['04. Breakdown & wrap-up', 3],
    ]);
    expect(offerings[0].groups[2].items[0]).toBe('Up to eight hours of on-site wedding management');
    expect(offerings[0].footnote).toMatch(/^Greater Phoenix travel included\./);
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