// Print options for a quote: one "הדפס" dialog with three toggles replaces the
// old three buttons (regular quote / contractor spec / customer spec).

export const DEFAULT_PRINT_OPTIONS = { prices: true, details: true, sketch: true };

// Prices only → the regular price-quote layout (QuotePrintView).
// Anything else → the spec layout (QuoteSpecPrintView) with sections toggled.
export function printLayout({ prices, details, sketch } = {}) {
  return prices && !details && !sketch ? "quote" : "spec";
}

export function printFileLabel(options = {}) {
  if (printLayout(options) === "quote") return "הצעת-מחיר";
  return options.prices ? "מפרט-עם-מחירים" : "מפרט";
}
