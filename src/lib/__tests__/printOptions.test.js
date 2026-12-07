import { describe, it, expect } from 'vitest';
import { DEFAULT_PRINT_OPTIONS, printLayout, printFileLabel } from '../printOptions';

describe('printLayout', () => {
  it('uses the regular quote layout for prices only', () => {
    expect(printLayout({ prices: true, details: false, sketch: false })).toBe('quote');
  });

  it.each([
    [{ prices: true, details: true, sketch: true }],
    [{ prices: true, details: true, sketch: false }],
    [{ prices: true, details: false, sketch: true }],
    [{ prices: false, details: true, sketch: true }],
    [{ prices: false, details: false, sketch: true }],
    [{ prices: false, details: true, sketch: false }],
    [{ prices: false, details: false, sketch: false }],
  ])('uses the spec layout for %o', (opts) => {
    expect(printLayout(opts)).toBe('spec');
  });

  it('defaults to everything selected', () => {
    expect(DEFAULT_PRINT_OPTIONS).toEqual({ prices: true, details: true, sketch: true });
  });
});

describe('printFileLabel', () => {
  it('names each layout', () => {
    expect(printFileLabel({ prices: true })).toBe('הצעת-מחיר');
    expect(printFileLabel({ prices: true, sketch: true })).toBe('מפרט-עם-מחירים');
    expect(printFileLabel({ prices: false, details: true })).toBe('מפרט');
  });
});
