"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { estimate } from "@/lib/pricing";
import { cn } from "@/lib/cn";

export default function Pricing() {
  const { t, href } = useLocale();
  const p = t.pricing;
  const [tab, setTab] = useState(0);
  const price = (id: string, type: string) => estimate({ type, size: id, from: "", to: "", floor: "lift", extras: [] });
  const rows =
    tab === 0
      ? p.rows.map((r) => ({ id: r.id, label: r.size, meta: `${r.crew} · ${r.time}`, range: price(r.id, r.id === "5br" ? "villa" : "apartment") }))
      : (tab === 1 ? t.quote.officeSizes : t.quote.smallSizes).map((r) => ({ id: r.id, label: r.label, meta: "", range: price(r.id, tab === 1 ? "office" : "small") }));

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute -top-40 end-0 hidden size-[520px] lg:block rounded-full bg-[#1c3763] opacity-60 blur-[120px]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} light />
          <Reveal delay={0.1}>
            <Link href={href("quote")} className="group/btn mt-9 inline-flex h-[52px] items-center gap-2 rounded-full bg-brand px-7 font-semibold text-brand-ink transition-colors hover:bg-brand-hover">
              {p.cta} <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-2">
            <div className="relative grid grid-cols-3 rounded-[22px] bg-white/[0.05] p-1">
              {p.tabs.map((label, i) => (
                <button key={label} onClick={() => setTab(i)} className={cn("relative z-10 h-11 rounded-[18px] text-sm font-semibold transition-colors", tab === i ? "text-navy" : "text-white/65 hover:text-white")}>
                  {tab === i && <motion.span layoutId="price-tab" className="absolute inset-0 -z-10 rounded-[18px] bg-brand" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                  {label}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.ul key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="mt-2 divide-y divide-white/10 px-4 sm:px-5">
                {rows.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-display text-[17px] font-medium">{r.label}</p>
                      {r.meta && <p className="mt-0.5 text-[13px] text-white/50">{r.meta}</p>}
                    </div>
                    <p className="font-display text-[18px] font-semibold whitespace-nowrap tabular-nums" dir="ltr">
                      {r.range[0].toLocaleString()} <span className="text-white/35">–</span> {r.range[1].toLocaleString()} <span className="text-xs font-medium text-brand">{t.common.aed}</span>
                    </p>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
          <p className="mt-4 text-[13px] text-white/45">{p.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
