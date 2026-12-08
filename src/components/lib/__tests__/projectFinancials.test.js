import { describe, it, expect } from "vitest";
import { calculateProjectFinancials } from "../projectFinancials";

const q = (over) => ({ project_id: "p1", status: "approved", ...over });

describe("calculateProjectFinancials — VAT totals", () => {
  it("sums approved quotes including VAT, keeping pre-VAT totals unchanged", () => {
    const fin = calculateProjectFinancials("p1", {
      allQuotes: [
        q({ addition_number: 0, amount: 1000, total_with_vat: 1180 }),
        q({ addition_number: 1, amount: 100, total_with_vat: 118 }),
        q({ addition_number: 2, amount: 500, total_with_vat: 590, status: "draft" }),
        q({ addition_number: 0, amount: 9999, total_with_vat: 9999, project_id: "other" }),
      ],
    });
    expect(fin.initial_quote).toBe(1000);
    expect(fin.total_sale).toBe(1100);
    expect(fin.initial_quote_with_vat).toBe(1180);
    expect(fin.additions_total_with_vat).toBe(118);
    expect(fin.total_sale_with_vat).toBe(1298);
  });

  it("falls back to amount when a quote has no total_with_vat", () => {
    const fin = calculateProjectFinancials("p1", {
      allQuotes: [q({ addition_number: 0, amount: 700 })],
    });
    expect(fin.total_sale_with_vat).toBe(700);
  });

  it("is zero when there is no approved quote", () => {
    const fin = calculateProjectFinancials("p1", { allQuotes: [] });
    expect(fin.total_sale_with_vat).toBe(0);
  });

  it("measures the balance to collect against the VAT-inclusive total", () => {
    const fin = calculateProjectFinancials("p1", {
      allQuotes: [q({ addition_number: 0, amount: 1000, total_with_vat: 1180 })],
      allPayments: [{ project_id: "p1", amount: 1000 }],
    });
    expect(fin.balance_to_collect).toBe(180);
    expect(fin.gross_profit).toBe(1000);
  });
});
