import { formatCurrency as fmt } from "@/lib/format";

// Totals block (discount, before VAT, VAT, total to pay) shared by both print
// layouts. Inline styles only — html2canvas screenshots the DOM.
export default function QuoteTotalsPrint({ quoteForm, totals }) {
  const row = { display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #e2e8f0", fontSize: "13px" };
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "32px" }}>
      <div style={{ width: "280px" }}>
        {(quoteForm.discount_percent > 0) && (
          <div style={row}>
            <span style={{ color: "#64748b" }}>הנחה {quoteForm.discount_percent}%</span>
            <span>-{fmt(totals.linesTotal - totals.subtotal)}</span>
          </div>
        )}
        <div style={row}>
          <span style={{ color: "#64748b" }}>סכום לפני מע"מ</span>
          <span>{fmt(totals.subtotal)}</span>
        </div>
        <div style={row}>
          <span style={{ color: "#64748b" }}>מע"מ {quoteForm.vat_percent}%</span>
          <span>{fmt(totals.vatAmount)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "12px", background: "#2563eb", color: "#fff", borderRadius: "8px", marginTop: "4px" }}>
          <span style={{ fontWeight: "bold", fontSize: "16px" }}>סה"כ לתשלום</span>
          <span style={{ fontWeight: "bold", fontSize: "16px" }}>{fmt(totals.totalWithVat)}</span>
        </div>
      </div>
    </div>
  );
}
