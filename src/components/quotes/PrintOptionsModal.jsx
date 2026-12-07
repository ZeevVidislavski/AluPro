import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { DEFAULT_PRINT_OPTIONS } from "@/lib/printOptions";
import { Printer, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CompanyHeaderService } from "@/services";

// company_headers.logo_url is an internal Storage path, not a
// displayable URL (see docs/PHASE_6_IMPLEMENTATION_PLAN.md section 3) —
// this resolves it to a signed URL on demand. This bug (rendering the
// raw path as <img src>) predated Phase 11; it existed since Phase 6
// because this file wasn't in that phase's scope — see
// docs/PHASE_11_IMPLEMENTATION_PLAN.md section 5.1.
function HeaderThumbnail({ path }) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let cancelled = false;
    if (!path) return;
    CompanyHeaderService.getLogoUrl(path).then((signedUrl) => {
      if (!cancelled) setUrl(signedUrl);
    });
    return () => { cancelled = true; };
  }, [path]);

  if (!path) return null;
  if (!url) return <Loader2 className="w-4 h-4 animate-spin text-muted-foreground/60 shrink-0" />;
  return <img src={url} alt="" className="h-10 w-auto object-contain rounded" />;
}

const OPTIONS = [
  { key: "prices", label: "מחירים" },
  { key: "details", label: "פרטים טכניים" },
  { key: "sketch", label: "שרטוט" },
];

// One print dialog: what to include (prices / details / sketch) and which
// company header to use. The totals with VAT are always printed.
export default function PrintOptionsModal({ open, onClose, headers = [], onConfirm }) {
  const defaultHeader = headers.find(h => h.is_default);
  const [selectedId, setSelectedId] = useState(defaultHeader?.id || null);
  const [options, setOptions] = useState(DEFAULT_PRINT_OPTIONS);

  // headers load asynchronously — pick the default once it arrives
  useEffect(() => {
    if (defaultHeader && selectedId === null) setSelectedId(defaultHeader.id);
  }, [defaultHeader?.id]);

  const handleConfirm = () => {
    const selected = headers.find(h => h.id === selectedId) || null;
    onConfirm(selected, options);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-primary" />
            הדפסה
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">מה להציג</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {OPTIONS.map(o => (
              <div key={o.key} className="flex items-center gap-2">
                <Checkbox
                  id={`print-${o.key}`}
                  checked={options[o.key]}
                  onCheckedChange={(v) => setOptions(prev => ({ ...prev, [o.key]: v === true }))}
                />
                <Label htmlFor={`print-${o.key}`} className="cursor-pointer">{o.label}</Label>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">שורת הסיכום כולל מע"מ מודפסת תמיד.</p>
        </div>

        {headers.length > 0 && <p className="text-sm font-medium text-foreground pt-2">כותרת</p>}
        {headers.length > 0 && <div className="space-y-2 max-h-72 overflow-y-auto">
          <button
            onClick={() => setSelectedId(null)}
            className={cn(
              "w-full text-right px-4 py-3 rounded-xl border transition-colors",
              selectedId === null
                ? "border-primary/40 bg-secondary"
                : "border-border hover:bg-background"
            )}
          >
            <p className="font-medium text-foreground">ללא כותרת</p>
          </button>
          {headers.map(h => (
            <button
              key={h.id}
              onClick={() => setSelectedId(h.id)}
              className={cn(
                "w-full text-right px-4 py-3 rounded-xl border transition-colors flex items-center gap-3",
                selectedId === h.id
                  ? "border-primary/40 bg-secondary"
                  : "border-border hover:bg-background"
              )}
            >
              <HeaderThumbnail path={h.logo_url} />
              <div>
                <p className="font-medium text-foreground">{h.name}</p>
                {h.company_name && <p className="text-xs text-muted-foreground">{h.company_name}</p>}
                {h.subtitle && <p className="text-xs text-muted-foreground">{h.subtitle}</p>}
              </div>
              {h.is_default && <span className="mr-auto text-xs text-primary/80">ברירת מחדל</span>}
            </button>
          ))}
        </div>}

        <div className="flex gap-2 pt-1">
          <Button className="flex-1 bg-primary hover:bg-primary-hover" onClick={handleConfirm}>
            הדפס PDF
          </Button>
          <Button variant="outline" onClick={onClose}>ביטול</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}