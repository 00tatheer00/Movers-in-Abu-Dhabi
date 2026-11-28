"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import { ArrowRight, ChevronDown, Home, MapPin, Navigation } from "lucide-react";
import { useLocale } from "@/components/providers";
import { areas } from "@/lib/areas";
import { estimate } from "@/lib/pricing";
import { cn } from "@/lib/cn";

function Field({ icon: Icon, label, value, onChange, children }: { icon: typeof Home; label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <label className="group relative flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-bg-soft/70">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy/[0.06] text-navy dark:bg-white/10 dark:text-white"><Icon className="size-[18px]" /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-medium text-muted">{label}</span>
        <select value={value} onChange={(e) => onChange(e.target.value)} className={cn("w-full cursor-pointer appearance-none truncate bg-transparent pe-5 text-[15px] font-semibold outline-none", value ? "text-ink" : "text-muted")}>
          {children}
        </select>
      </span>
      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
    </label>
  );
}

function Counter({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString());
  useEffect(() => { const c = animate(mv, value, { duration: 0.6, ease: "easeOut" }); return c.stop; }, [value, mv]);
  return <motion.span>{text}</motion.span>;
}

export default function QuickQuote() {
  const { t, href, locale } = useLocale();
  const router = useRouter();
  const [size, setSize] = useState("2br");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [lo, hi] = estimate({ type: size === "5br" ? "villa" : "apartment", size, from, to, floor: "lift", extras: [] });
  const opts = (
    <>
      <option value="">{t.quote.choose}</option>
      <optgroup label={t.areas.city}>{areas.filter((a) => a.zone === "city").map((a) => <option key={a.id} value={a.id}>{a[locale]}</option>)}</optgroup>
      <optgroup label={t.areas.uae}>{areas.filter((a) => a.zone === "uae").map((a) => <option key={a.id} value={a.id}>{a[locale]}</option>)}</optgroup>
    </>
  );
  const go = () => router.push(`${href("quote")}?${new URLSearchParams({ size, ...(from && { from }), ...(to && { to }) })}`);
  return (
    <div className="rounded-[28px] border border-line bg-surface p-2 shadow-lg">
      <div className="flex items-center justify-between px-4 pt-3 pb-1 lg:hidden">
        <h2 className="font-display text-lg font-semibold text-ink">{t.quick.title}</h2>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center">
        <Field icon={Home} label={t.quote.sizeQ} value={size} onChange={setSize}>
          {t.quote.sizes.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </Field>
        <span className="mx-4 h-px bg-line lg:mx-0 lg:h-10 lg:w-px" />
        <Field icon={MapPin} label={t.quote.from} value={from} onChange={setFrom}>{opts}</Field>
        <span className="mx-4 h-px bg-line lg:mx-0 lg:h-10 lg:w-px" />
        <Field icon={Navigation} label={t.quote.to} value={to} onChange={setTo}>{opts}</Field>
        <div className="mt-2 flex items-center gap-3 rounded-[22px] bg-navy p-2 ps-5 text-white lg:mt-0 lg:ms-2">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-white/55">{t.quote.estimate}</p>
            <p className="font-display text-[19px] font-semibold whitespace-nowrap tabular-nums" dir="ltr">
              <Counter value={lo} /> – <Counter value={hi} /> <span className="text-xs font-medium text-brand">{t.common.aed}</span>
            </p>
          </div>
          <button onClick={go} className="group/btn flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-brand px-5 text-[15px] font-semibold text-brand-ink transition-colors hover:bg-brand-hover">
            {t.quick.button}
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}
