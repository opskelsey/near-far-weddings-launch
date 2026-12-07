import { describe, it, expect } from 'vitest';
import { offerings, INSTAGRAM_URL } from '@/lib/wedding-offerings';

describe('Wedding offering rules', () => {
  it('offers the three packages in the supplied pricing-guide order', () => {
    expect(offerings.map(o => o.name)).toEqual(['Planning & Coordination', 'Month-Of Coordination', 'Intimate Wedding Coordination']);
  });
  it('prices Planning & Coordination starting at $3,500', () => {
    expect(offerings[0].price).toBe(3500);
    expect(offerings[0].priceLabel).toBe('Starting at $3,500');
  });
  it('prices Month-Of Coordination at $2,300', () => {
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
  it('keeps the Instagram account link ready for future use', () => {
    expect(INSTAGRAM_URL).toBe('https://www.instagram.com/marshallandroseevents');
  });
});