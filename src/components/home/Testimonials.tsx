"use client";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  const { t } = useLocale();
  const items = t.testimonials.items;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [paused, items.length]);
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);

  return (
    <section className="bg-bg-soft py-20 lg:py-28" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="flex flex-col">
          <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
          <div className="mt-8 flex items-center gap-3 lg:mt-auto">
            <button onClick={() => go(-1)} aria-label="Previous" className="grid size-12 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-navy hover:text-white">
              <ArrowLeft className="size-5 rtl:rotate-180" />
            </button>
            <button onClick={() => go(1)} aria-label="Next" className="grid size-12 place-items-center rounded-full bg-navy text-white transition-colors hover:bg-navy-2 dark:bg-white dark:text-navy">
              <ArrowRight className="size-5 rtl:rotate-180" />
            </button>
            <div className="ms-3 flex gap-1.5">
              {items.map((_, k) => (
                <button key={k} onClick={() => setI(k)} aria-label={`${k + 1}`} className="h-1.5 overflow-hidden rounded-full bg-line transition-all" style={{ width: k === i ? 32 : 12 }}>
                  {k === i && <motion.span key={`${i}-${paused}`} initial={{ width: 0 }} animate={{ width: paused ? "100%" : "100%" }} transition={{ duration: paused ? 0 : 6, ease: "linear" }} className="block h-full bg-brand" />}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-surface p-8 sm:p-12">
          <Quote className="absolute end-8 top-8 size-16 text-brand/20" />
          {/* all reviews share one grid cell, so the card height never changes */}
          <div className="grid">
            {items.map((r, k) => (
              <motion.figure
                key={k}
                aria-hidden={k !== i}
                initial={false}
                animate={{ opacity: k === i ? 1 : 0, y: k === i ? 0 : 12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`[grid-area:1/1] ${k === i ? "" : "pointer-events-none"}`}
              >
                <div className="flex gap-1 text-brand">{Array.from({ length: 5 }).map((_, n) => <Star key={n} className="size-4 fill-current" />)}</div>
                <blockquote className="font-display mt-6 text-[22px] leading-[1.45] font-medium tracking-tight text-ink sm:text-[28px]">“{r.text}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="font-display grid size-12 place-items-center rounded-full bg-navy text-lg font-semibold text-brand">{r.name[0]}</span>
                  <span>
                    <span className="block font-semibold text-ink">{r.name}</span>
                    <span className="block text-sm text-muted">{r.area}</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
