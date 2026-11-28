"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MapPin, Navigation, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/components/providers";
import { areas } from "@/lib/areas";
import { cn } from "@/lib/cn";

export default function AreaSheet({ open, title, value, onClose, onPick }: { open: boolean; title: string; value: string; onClose: () => void; onPick: (id: string) => void }) {
  const { locale, t } = useLocale();
  const [q, setQ] = useState("");
  useEffect(() => {
    if (!open) return;
    setQ("");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);
  const list = useMemo(() => areas.filter((a) => `${a.en} ${a.ar}`.toLowerCase().includes(q.toLowerCase())), [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="absolute inset-0 bg-[#050b1f]/55 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-label={title}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, i) => { if (i.offset.y > 120 || i.velocity.y > 600) onClose(); }}
            className="relative flex max-h-[85dvh] w-full max-w-lg flex-col rounded-t-[32px] bg-surface pb-safe shadow-2xl sm:rounded-[32px]"
          >
            <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-line sm:hidden" />
            <div className="flex items-center justify-between px-5 pt-3 pb-3">
              <h3 className="text-lg font-extrabold text-ink">{title}</h3>
              <button onClick={onClose} className="grid size-9 place-items-center rounded-full bg-bg-soft text-ink active:scale-90" aria-label="Close"><X className="size-4" /></button>
            </div>
            <div className="px-5">
              <label className="flex h-12 items-center gap-2 rounded-2xl border border-line bg-bg px-4 focus-within:border-brand">
                <Search className="size-4 text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.quote.choose} className="w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-muted" />
              </label>
            </div>
            <div className="no-scrollbar mt-3 flex-1 overflow-y-auto px-3 pb-4" onPointerDownCapture={(e) => e.stopPropagation()}>
              {(["city", "uae"] as const).map((zone) => {
                const items = list.filter((a) => a.zone === zone);
                if (!items.length) return null;
                return (
                  <div key={zone} className="mt-2">
                    <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-muted">{zone === "city" ? t.areas.city : t.areas.uae}</p>
                    {items.map((a) => {
                      const sel = a.id === value;
                      return (
                        <button key={a.id} onClick={() => { onPick(a.id); onClose(); }} className={cn("flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-start transition active:scale-[0.98]", sel ? "bg-brand/10" : "hover:bg-bg-soft")}>
                          <span className={cn("grid size-9 place-items-center rounded-xl", zone === "city" ? "bg-brand/10 text-brand" : "bg-teal/10 text-teal")}>
                            {zone === "city" ? <MapPin className="size-4" /> : <Navigation className="size-4" />}
                          </span>
                          <span className="flex-1">
                            <span className="block text-[15px] font-semibold text-ink">{a[locale]}</span>
                            {a.km && <span className="text-xs text-muted">~{a.km} km</span>}
                          </span>
                          {sel && <Check className="size-5 text-brand" />}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
