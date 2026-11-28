"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpDown, CalendarDays, Check, ChevronDown, MapPin, RotateCcw, Sunrise, Sun, Moon, Building, ArrowUpFromLine, Footprints } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/components/providers";
import { waLink } from "@/config/site";
import { areaById } from "@/lib/areas";
import { estimate, submitLead } from "@/lib/pricing";
import { formatDate, makeRef, quoteMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { serviceIcons } from "@/components/home/serviceIcons";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import AreaSheet from "./AreaSheet";

type Data = {
  type: string; size: string; from: string; to: string; floor: string;
  date: string; flexible: boolean; slot: string; extras: string[]; name: string; phone: string; notes: string;
};
const initial: Data = { type: "", size: "", from: "", to: "", floor: "lift", date: "", flexible: false, slot: "", extras: [], name: "", phone: "", notes: "" };
const typeFromService: Record<string, string> = { apartment: "apartment", villa: "villa", office: "office", single: "small", packing: "apartment", assembly: "apartment", intercity: "apartment", storage: "apartment" };

function Option({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "relative rounded-[20px] border bg-surface p-4 text-start transition-all duration-300",
        selected ? "border-navy ring-1 ring-navy dark:border-white dark:ring-white" : "border-line hover:border-ink/25",
        className,
      )}
    >
      {selected && (
        <motion.span layoutId={undefined} initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute end-3 top-3 grid size-5 place-items-center rounded-full bg-navy text-white dark:bg-white dark:text-navy">
          <Check className="size-3.5" strokeWidth={3} />
        </motion.span>
      )}
      {children}
    </motion.button>
  );
}

export default function QuoteWizard() {
  const { t, locale } = useLocale();
  const q = t.quote;
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [d, setD] = useState<Data>(initial);
  const [sheet, setSheet] = useState<null | "from" | "to">(null);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [ref, setRef] = useState("");

  useEffect(() => {
    const s = params.get("type");
    const to = params.get("to");
    const from = params.get("from");
    const size = params.get("size");
    const homeSizes = ["studio", "1br", "2br", "3br", "4br", "5br"];
    setD((p) => ({
      ...p,
      type: s ? typeFromService[s] ?? p.type : size && homeSizes.includes(size) ? (size === "5br" ? "villa" : "apartment") : p.type,
      size: size && homeSizes.includes(size) ? size : p.size,
      extras: s === "packing" ? ["packing"] : s === "assembly" ? ["assembly"] : s === "storage" ? ["storage"] : p.extras,
      to: to && areaById(to) ? to : p.to,
      from: from && areaById(from) ? from : p.from,
    }));
    if (size && homeSizes.includes(size) && from && to) setStep(3);
  }, [params]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));
  const sizes = d.type === "office" ? q.officeSizes : d.type === "small" ? q.smallSizes : d.type === "villa" ? q.sizes.slice(2) : q.sizes;
  const price = useMemo(() => estimate(d), [d]);
  const valid = [!!d.type, !!d.size, !!d.from && !!d.to, d.flexible || (!!d.date && !!d.slot), true, d.name.trim().length > 1 && d.phone.replace(/\D/g, "").length >= 7][step];
  const total = q.steps.length;

  const go = (n: number) => { setDir(n > step ? 1 : -1); setTouched(false); setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const next = () => {
    if (!valid) { setTouched(true); return; }
    if (step < total - 1) return go(step + 1);
    const label = (list: { id: string; label: string }[], id: string) => list.find((x) => x.id === id)?.label ?? id;
    const id = makeRef();
    const slot = q.slots.find((x) => x.id === d.slot);
    const msg = quoteMessage({
      ref: id,
      locale,
      name: d.name,
      phone: d.phone,
      type: label(q.types, d.type),
      size: label(sizes, d.size),
      access: d.floor === "ground" ? q.floorGround : d.floor === "stairs" ? q.floorStairs : q.floorLift,
      from: areaById(d.from)?.[locale] ?? d.from,
      to: areaById(d.to)?.[locale] ?? d.to,
      when: d.flexible ? q.flexible : `${formatDate(d.date, locale)} · ${slot?.label ?? ""} (${slot?.hint ?? ""})`,
      extras: d.extras.map((e) => label(q.extras, e)),
      estimate: price,
      notes: d.notes,
    });
    // open WhatsApp inside the click handler so mobile browsers don't block it
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    void submitLead({ ref: id, ...d, estimate: price, locale });
    setRef(id);
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const today = new Date().toISOString().slice(0, 10);
  const err = (show: boolean) => touched && show && <p className="mt-3 text-sm font-semibold text-[#e5484d]">{q.required}</p>;
  const swap = () => setD((p) => ({ ...p, from: p.to, to: p.from }));

  if (done)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-lg rounded-[28px] border border-line bg-surface p-8 text-center shadow-lg">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-teal/12 text-teal"><Check className="size-8" strokeWidth={2.5} /></span>
        <h2 className="font-display mt-6 text-2xl font-semibold text-ink">{q.successTitle}</h2>
        <p className="mt-2 text-muted">{q.successText}</p>
        {ref && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-1.5 text-sm text-muted">
            {q.refLabel} <b className="font-display tracking-wider text-ink" dir="ltr">{ref}</b>
          </p>
        )}
        <p className="mt-6 text-sm text-muted">{q.estimate}</p>
        <p className="text-3xl font-bold tracking-tight text-ink tabular-nums">{price[0].toLocaleString()} – {price[1].toLocaleString()} <span className="text-base">{t.common.aed}</span></p>
        <button onClick={() => { setD(initial); setDone(false); go(0); }} className="mx-auto mt-8 flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink hover:border-ink/30">
          <RotateCcw className="size-4" /> {q.again}
        </button>
      </motion.div>
    );

  const slotIcons = [Sunrise, Sun, Moon];

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_340px]">
      <div>
        {/* progress */}
        <div className="rounded-[22px] border border-line bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-ink">{q.steps[step]}</span>
            <span className="font-semibold text-muted">{q.step} {step + 1} {q.of} {total}</span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {q.steps.map((s, i) => (
              <button key={s} onClick={() => i < step && go(i)} className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-soft" aria-label={s}>
                <motion.span className="block h-full rounded-full bg-brand" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-5 min-h-[420px] overflow-hidden">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: (t.dir === "rtl" ? -1 : 1) * dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: (t.dir === "rtl" ? 1 : -1) * dir * 40 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 && (
                <>
                  <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">{q.typeQ}</h2>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {q.types.map((o) => {
                      const Icon = serviceIcons[o.id];
                      return (
                        <Option key={o.id} selected={d.type === o.id} onClick={() => { set("type", o.id); set("size", ""); }} className="flex flex-col gap-3 p-5">
                          <span className="grid size-11 place-items-center rounded-lg bg-navy/[0.06] text-navy dark:bg-white/10 dark:text-white"><Icon className="size-[22px]" strokeWidth={1.8} /></span>
                          <span>
                            <span className="block font-bold text-ink">{o.label}</span>
                            <span className="text-xs text-muted">{o.hint}</span>
                          </span>
                        </Option>
                      );
                    })}
                  </div>
                  {err(!d.type)}
                </>
              )}

              {step === 1 && (
                <>
                  <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">{q.sizeQ}</h2>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {sizes.map((o, i) => (
                      <Option key={o.id} selected={d.size === o.id} onClick={() => set("size", o.id)} className="p-5">
                        <span className="flex items-end gap-1">
                          {Array.from({ length: Math.min(i + 1, 5) }).map((_, k) => (
                            <span key={k} className={cn("w-2.5 rounded-sm", d.size === o.id ? "bg-navy dark:bg-white" : "bg-ink/15")} style={{ height: 10 + k * 5 }} />
                          ))}
                        </span>
                        <span className="mt-3 block font-bold text-ink">{o.label}</span>
                      </Option>
                    ))}
                  </div>
                  {err(!d.size)}
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">{q.routeQ}</h2>
                  <div className="relative mt-5 rounded-xl border border-line bg-surface p-1.5">
                    {(["from", "to"] as const).map((k, i) => (
                      <button key={k} onClick={() => setSheet(k)} className={cn("flex w-full items-center gap-3 rounded-lg p-3.5 text-start transition-colors hover:bg-bg-soft", i === 0 && "border-b border-line")}>
                        <span className={cn("grid size-10 place-items-center rounded-lg", i === 0 ? "bg-brand/10 text-brand" : "bg-teal/10 text-teal")}>
                          <MapPin className="size-5" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-xs font-semibold text-muted">{k === "from" ? q.from : q.to}</span>
                          <span className={cn("block text-[16px] font-bold", d[k] ? "text-ink" : "text-muted/70")}>{d[k] ? areaById(d[k])?.[locale] : q.choose}</span>
                        </span>
                        <ChevronDown className="size-5 text-muted" />
                      </button>
                    ))}
                    <motion.button whileTap={{ rotate: 180, scale: 0.9 }} onClick={swap} aria-label="swap" className="absolute end-14 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg border border-line bg-surface text-ink">
                      <ArrowUpDown className="size-4" />
                    </motion.button>
                  </div>
                  {err(!d.from || !d.to)}
                  <h3 className="mt-7 font-bold text-ink">{q.floorQ}</h3>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {[
                      { id: "ground", label: q.floorGround, Icon: Building },
                      { id: "lift", label: q.floorLift, Icon: ArrowUpFromLine },
                      { id: "stairs", label: q.floorStairs, Icon: Footprints },
                    ].map(({ id, label, Icon }) => (
                      <Option key={id} selected={d.floor === id} onClick={() => set("floor", id)} className="flex flex-col items-center gap-2 p-3 text-center">
                        <Icon className={cn("size-5", d.floor === id ? "text-navy dark:text-white" : "text-muted")} />
                        <span className="text-xs font-bold text-ink">{label}</span>
                      </Option>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">{q.dateQ}</h2>
                  <label className={cn("mt-5 flex items-center gap-3 rounded-xl border bg-surface p-4 transition-colors", d.flexible ? "opacity-50" : "border-line focus-within:border-brand")}>
                    <CalendarDays className="size-5 text-muted" />
                    <input type="date" min={today} value={d.date} disabled={d.flexible} onChange={(e) => set("date", e.target.value)} className="w-full bg-transparent text-[16px] font-semibold text-ink outline-none [color-scheme:light] dark:[color-scheme:dark]" />
                  </label>
                  <div className={cn("mt-3 grid grid-cols-3 gap-2.5", d.flexible && "pointer-events-none opacity-50")}>
                    {q.slots.map((s, i) => {
                      const Icon = slotIcons[i];
                      return (
                        <Option key={s.id} selected={d.slot === s.id} onClick={() => set("slot", s.id)} className="flex flex-col items-center gap-1.5 p-3 text-center">
                          <Icon className={cn("size-5", d.slot === s.id ? "text-navy dark:text-white" : "text-muted")} />
                          <span className="text-sm font-bold text-ink">{s.label}</span>
                          <span className="text-[11px] text-muted" dir="ltr">{s.hint}</span>
                        </Option>
                      );
                    })}
                  </div>
                  <button onClick={() => set("flexible", !d.flexible)} className="mt-4 flex items-center gap-3 text-sm font-semibold text-ink">
                    <span className={cn("relative h-7 w-12 rounded-full transition-colors", d.flexible ? "bg-navy dark:bg-white/60" : "bg-ink/15")}>
                      <motion.span layout className={cn("absolute top-1 size-5 rounded-full bg-white shadow", d.flexible ? "end-1" : "start-1")} />
                    </span>
                    {q.flexible}
                  </button>
                  {err(!d.flexible && (!d.date || !d.slot))}
                </>
              )}

              {step === 4 && (
                <>
                  <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">{q.extrasQ}</h2>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {q.extras.map((e) => {
                      const on = d.extras.includes(e.id);
                      return (
                        <Option key={e.id} selected={on} onClick={() => set("extras", on ? d.extras.filter((x) => x !== e.id) : [...d.extras, e.id])} className="flex items-center gap-3 pe-12">
                          <span className={cn("grid size-5 shrink-0 place-items-center rounded border-2", on ? "border-navy bg-navy text-white dark:border-white dark:bg-white dark:text-navy" : "border-line")}>{on && <Check className="size-3.5" strokeWidth={3} />}</span>
                          <span>
                            <span className="block text-[15px] font-bold text-ink">{e.label}</span>
                            <span className="text-xs text-muted">{e.hint}</span>
                          </span>
                        </Option>
                      );
                    })}
                  </div>
                </>
              )}

              {step === 5 && (
                <>
                  <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">{q.detailsQ}</h2>
                  <div className="mt-5 space-y-3">
                    {([["name", q.name, "text", "name"], ["phone", q.phone, "tel", "tel"]] as const).map(([k, label, type, ac]) => (
                      <label key={k} className="block">
                        <span className="text-sm font-semibold text-ink">{label}</span>
                        <input
                          type={type}
                          autoComplete={ac}
                          dir={k === "phone" ? "ltr" : undefined}
                          inputMode={k === "phone" ? "tel" : undefined}
                          placeholder={k === "phone" ? "+971 5x xxx xxxx" : ""}
                          value={d[k]}
                          onChange={(e) => set(k, e.target.value)}
                          className={cn("mt-1.5 h-12 w-full rounded-lg border bg-surface px-3.5 text-[16px] text-ink outline-none transition-colors focus:border-navy dark:focus:border-white/40", touched && !valid ? "border-[#e5484d]/60" : "border-line", k === "phone" && "rtl:text-end")}
                        />
                      </label>
                    ))}
                    <label className="block">
                      <span className="text-sm font-semibold text-ink">{q.notes}</span>
                      <textarea rows={3} value={d.notes} placeholder={q.notesPh} onChange={(e) => set("notes", e.target.value)} className="mt-1.5 w-full rounded-lg border border-line bg-surface p-3.5 text-[16px] text-ink outline-none focus:border-navy dark:focus:border-white/40" />
                    </label>
                  </div>
                  {err(true)}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* actions — sticky above bottom nav on mobile */}
        <div className="sticky bottom-[92px] z-30 mt-4 lg:static">
          <div className="flex items-center gap-3 rounded-[22px] border border-line bg-surface p-2 shadow-lg lg:bg-transparent lg:p-0 lg:shadow-none lg:border-0">
            {step > 0 && (
              <motion.button whileTap={{ scale: 0.92 }} onClick={() => go(step - 1)} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink" aria-label={q.back}>
                <ArrowLeft className="size-5 rtl:rotate-180" />
              </motion.button>
            )}
            <div className="min-w-0 flex-1 lg:hidden">
              <p className="text-[11px] font-semibold text-muted">{q.estimate}</p>
              <p className="truncate text-lg font-bold text-ink">{d.size ? `${price[0].toLocaleString()}–${price[1].toLocaleString()}` : "—"} <span className="text-xs font-bold text-muted">{t.common.aed}</span></p>
            </div>
            <motion.button whileTap={{ scale: 0.95 }} onClick={next} className={cn("flex h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors lg:ms-auto lg:px-8", step === total - 1 ? "bg-[#1fa855] text-white hover:bg-[#178f47]" : "bg-brand text-brand-ink hover:bg-brand-hover")}>
              {step === total - 1 ? <><WhatsAppIcon className="size-5" />{q.submit}</> : <>{q.next}<ArrowRight className="size-5 rtl:rotate-180" /></>}
            </motion.button>
          </div>
        </div>
      </div>

      {/* desktop summary */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 overflow-hidden rounded-[28px] bg-navy p-7 text-white shadow-lg">
          <p className="text-sm font-semibold text-white/60">{q.estimate}</p>
          <motion.p key={price.join()} initial={{ opacity: 0.3, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display mt-1 text-4xl font-semibold tracking-tight">
            {d.size ? <>{price[0].toLocaleString()}<span className="text-white/40"> – </span>{price[1].toLocaleString()}</> : "—"}
            <span className="ms-1.5 text-base text-brand">{t.common.aed}</span>
          </motion.p>
          <p className="mt-2 text-xs leading-relaxed text-white/55">{q.estimateNote}</p>
          <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
            <p className="font-bold">{q.summary}</p>
            {[
              [q.steps[0], q.types.find((x) => x.id === d.type)?.label],
              [q.steps[1], sizes.find((x) => x.id === d.size)?.label],
              [q.from, d.from && areaById(d.from)?.[locale]],
              [q.to, d.to && areaById(d.to)?.[locale]],
              [q.steps[3], d.flexible ? q.flexible : d.date],
              [q.steps[4], d.extras.length ? d.extras.length : ""],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex justify-between gap-3">
                <span className="text-white/55">{k}</span>
                <span className="text-end font-semibold">{v || "—"}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <AreaSheet open={!!sheet} title={sheet === "to" ? q.to : q.from} value={sheet ? d[sheet] : ""} onClose={() => setSheet(null)} onPick={(id) => sheet && set(sheet, id)} />
    </div>
  );
}
