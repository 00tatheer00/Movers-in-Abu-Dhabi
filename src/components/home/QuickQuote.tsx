"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLocale } from "@/components/providers";
import { areas } from "@/lib/areas";
import { estimate } from "@/lib/pricing";
import { cn } from "@/lib/cn";

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[13px] font-medium text-muted">{label}</span>
      <span className="relative mt-1.5 block">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={cn("h-12 w-full appearance-none rounded-lg border border-line bg-surface ps-3.5 pe-10 text-[15px] font-medium outline-none transition-colors focus:border-navy dark:focus:border-white/40", value ? "text-ink" : "text-muted")}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </span>
    </label>
  );
}

export default function QuickQuote({ className = "" }: { className?: string }) {
  const { t, href, locale } = useLocale();
  const router = useRouter();
  const [size, setSize] = useState("2br");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [lo, hi] = estimate({ type: size === "5br" ? "villa" : "apartment", size, from, to, floor: "lift", extras: [] });
  const opts = (
    <>
      <optgroup label={t.areas.city}>{areas.filter((a) => a.zone === "city").map((a) => <option key={a.id} value={a.id}>{a[locale]}</option>)}</optgroup>
      <optgroup label={t.areas.uae}>{areas.filter((a) => a.zone === "uae").map((a) => <option key={a.id} value={a.id}>{a[locale]}</option>)}</optgroup>
    </>
  );
  const go = () => {
    const q = new URLSearchParams({ size, ...(from && { from }), ...(to && { to }) });
    router.push(`${href("quote")}?${q}`);
  };
  return (
    <div className={cn("rounded-xl border border-line bg-surface p-5 shadow-soft sm:p-6", className)}>
      <h2 className="text-lg font-bold text-ink">{t.quick.title}</h2>
      <div className="mt-4 grid gap-3">
        <Select label={t.quote.sizeQ} value={size} onChange={setSize}>
          {t.quote.sizes.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </Select>
        <div className="grid grid-cols-2 gap-3">
          <Select label={t.quote.from} value={from} onChange={setFrom}>
            <option value="">{t.quote.choose}</option>
            {opts}
          </Select>
          <Select label={t.quote.to} value={to} onChange={setTo}>
            <option value="">{t.quote.choose}</option>
            {opts}
          </Select>
        </div>
      </div>
      <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
        <div>
          <p className="text-[13px] text-muted">{t.quote.estimate}</p>
          <p className="text-xl font-bold tracking-tight text-ink tabular-nums">
            {lo.toLocaleString()} – {hi.toLocaleString()} <span className="text-sm font-semibold text-muted">{t.common.aed}</span>
          </p>
        </div>
      </div>
      <button onClick={go} className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand font-semibold text-white transition-colors hover:bg-brand-hover">
        {t.quick.button}
        <ArrowRight className="size-4 rtl:rotate-180" />
      </button>
      <p className="mt-3 text-center text-xs text-muted">{t.quick.note}</p>
    </div>
  );
}
