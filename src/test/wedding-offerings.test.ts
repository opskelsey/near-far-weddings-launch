import { describe, it, expect } from 'vitest';
import { offerings, INSTAGRAM_URL } from '@/lib/wedding-offerings';

describe('Wedding offering rules', () => {
  it('offers the three packages in the supplied pricing-guide order', () => {
    expect(offerings.map(o => o.name)).toEqual(['Planning and Coordination', 'Month-of Coordination', 'Intimate Wedding Coordination']);
  });
  it('prices Planning and Coordination starting at $3,500', () => {
    expect(offerings[0].price).toBe(3500);
    expect(offerings[0].priceLabel).toBe('Starting at $3,500');
  });
  it('prices Month-of Coordination at $2,300', () => {
    expect(offerings[1].price).toBe(2300);
    expect(offerings[1].priceLabel).toBe('$2,300');
  });
  it('prices Intimate Wedding Coordination at $1,800', () => {
    expect(offerings[2].price).toBe(1800);
    expect(offerings[2].priceLabel).toBe('$1,800');
  });
  it('limits the intimate package to 50 guests', () => {
    expect(offerings[2].note).toBe('Maximum 50 guests.');
  });
  it('includes the supplied hours and assistant commitments', () => {
    expect(offerings[0].inclusions).toContain('Up to 12 hours of wedding-day coordination with one guaranteed assistant');
    expect(offerings[1].inclusions).toContain('Up to 10 hours of wedding-day coordination with one guaranteed assistant');
    expect(offerings[2].inclusions).toContain('Up to 8 hours of wedding-day coordination');
    expect(offerings[2].inclusions).toContain('Email and phone support for the final four weeks');
    expect(offerings[1].description).toContain('Six weeks before the wedding');
  });
  it('keeps the Instagram account link ready for future use', () => {
    expect(INSTAGRAM_URL).toBe('https://www.instagram.com/marshallandroseevents');
  });
});