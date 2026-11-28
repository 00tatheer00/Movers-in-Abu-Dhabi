"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";

/** "Our standard" checklist + the four reasons to choose us. */
export default function WhyUs() {
  const { t } = useLocale();
  return (
    <section className="py-16 lg:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={t.standards.eyebrow} title={t.standards.title} subtitle={t.standards.subtitle} />
          <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-8 divide-y divide-line border-y border-line">
            {t.standards.items.map((s) => (
              <motion.li key={s} variants={item} className="flex items-center gap-3 py-3.5 text-[15px] text-ink">
                <Check className="size-4 shrink-0 text-teal" strokeWidth={2.6} />
                {s}
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <div>
          <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} />
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {t.why.items.map((w) => (
              <motion.div key={w.title} variants={item} className="bg-surface p-6">
                <h3 className="text-[16px] font-semibold text-ink">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
