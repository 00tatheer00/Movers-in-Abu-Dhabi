"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { CalendarCheck, ClipboardList, KeyRound } from "lucide-react";
import { useRef } from "react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = [ClipboardList, CalendarCheck, KeyRound];

export default function HowItWorks() {
  const { t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={t.how.eyebrow} title={t.how.title} center />
        <div ref={ref} className="relative mt-16">
          {/* desktop line */}
          <div className="absolute inset-x-[16.6%] top-8 hidden h-px bg-line lg:block">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-brand rtl:origin-right" />
          </div>
          {/* mobile line */}
          <div className="absolute start-8 top-8 bottom-8 w-px bg-line lg:hidden">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-brand" />
          </div>
          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {t.how.steps.map((s, i) => {
              const Icon = icons[i];
              return (
                <motion.li key={s.title} initial={{ opacity: 0, y: 30 }} data-reveal whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
                  <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-full border border-line bg-surface text-navy shadow-soft dark:text-white">
                    <Icon className="size-6" strokeWidth={1.8} />
                    <span className="font-display absolute -end-1 -top-1 grid size-6 place-items-center rounded-full bg-brand text-[11px] font-bold text-navy">{i + 1}</span>
                  </span>
                  <div className="lg:mt-2">
                    <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted lg:mx-auto">{s.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
