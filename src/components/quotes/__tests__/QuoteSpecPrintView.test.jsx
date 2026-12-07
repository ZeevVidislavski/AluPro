import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import QuoteSpecPrintView from '../QuoteSpecPrintView';

const props = {
  quote: { project_name: 'בדיקה', customer_name: 'לקוח' },
  items: [{ id: 'i1', description: 'חלון סלון', width_cm: 100, height_cm: 120, quantity: 2, opening_type: 'slide2' }],
  componentsMap: { i1: [] },
  quoteForm: { quote_date: '2026-12-01', discount_percent: 0, vat_percent: 18 },
  totals: { linesTotal: 1000, subtotal: 1000, vatAmount: 180, totalWithVat: 1180 },
  project: { aluminum_color: 'לבן' },
};
const render = (opts) => renderToStaticMarkup(<QuoteSpecPrintView {...props} {...opts} />);

describe('QuoteSpecPrintView print options', () => {
  it('shows every section when everything is selected', () => {
    const html = render({ showPrices: true, showDetails: true, showSketch: true });
    expect(html).toContain('דגם משורטט');
    expect(html).toContain('סדרת פרופילים');
    expect(html).toContain('מחיר ליחידה');
  });

  it('hides the sketch, details and prices when not selected', () => {
    const html = render({ showPrices: false, showDetails: false, showSketch: false });
    expect(html).not.toContain('דגם משורטט');
    expect(html).not.toContain('<svg');
    expect(html).not.toContain('סדרת פרופילים');
    expect(html).not.toContain('מחיר ליחידה');
    expect(html).toContain('חלון סלון');
  });

  it.each([
    [{ showPrices: false, showDetails: false, showSketch: false }],
    [{ showPrices: false, showDetails: true, showSketch: true }],
    [{ showPrices: true, showDetails: true, showSketch: true }],
  ])('always prints the totals with VAT (%o)', (opts) => {
    expect(render(opts)).toContain('לתשלום');
  });
});
