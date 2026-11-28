"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";

export default function Testimonials() {
  const { t } = useLocale();
  return (
    <section className="py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0">
          {t.testimonials.items.map((r) => (
            <motion.figure key={r.name} variants={item} className="flex w-[85%] shrink-0 snap-start flex-col rounded-xl border border-line bg-surface p-6 lg:w-auto">
              <div className="flex gap-0.5 text-[#f2a33a]">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-3.5 fill-current" />)}</div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">{r.text}</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <span className="block text-sm font-semibold text-ink">{r.name}</span>
                <span className="block text-[13px] text-muted">{r.area}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
