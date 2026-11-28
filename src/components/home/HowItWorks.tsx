"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";

export default function HowItWorks() {
  const { t } = useLocale();
  return (
    <section className="bg-navy py-16 text-white lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow={t.how.eyebrow} title={t.how.title} light />
        <motion.ol variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-0">
          {t.how.steps.map((s, i) => (
            <motion.li key={s.title} variants={item} className="border-t border-white/15 pt-6 lg:pe-10">
              <span className="text-sm font-semibold text-brand tabular-nums">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.desc}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
