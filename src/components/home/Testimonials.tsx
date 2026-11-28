"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";

const colors = ["#ff7a2f", "#1b3d8f", "#13b5a3", "#7c5cff"];

export default function Testimonials() {
  const { t } = useLocale();
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
      </div>
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="no-scrollbar mx-auto mt-8 flex max-w-7xl snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 lg:grid lg:grid-cols-4 lg:gap-5 lg:px-8">
        {t.testimonials.items.map((r, i) => (
          <motion.figure key={r.name} variants={item} className="relative w-[84%] shrink-0 snap-start rounded-[28px] border border-line bg-surface p-6 shadow-soft lg:w-auto">
            <Quote className="absolute end-5 top-5 size-8 text-brand/15" />
            <div className="flex gap-0.5 text-brand-2">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}</div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-ink-soft">“{r.text}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full font-bold text-white" style={{ background: colors[i % 4] }}>{r.name[0]}</span>
              <span>
                <span className="block text-sm font-bold text-ink">{r.name}</span>
                <span className="block text-xs text-muted">{r.area}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
