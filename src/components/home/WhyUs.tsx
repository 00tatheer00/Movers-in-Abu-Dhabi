"use client";
import { motion } from "framer-motion";
import { HeartHandshake, Clock3, BadgeCheck, UserRound } from "lucide-react";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import { stagger, item } from "@/components/ui/Reveal";

const icons = [HeartHandshake, Clock3, BadgeCheck, UserRound];

export default function WhyUs() {
  const { t } = useLocale();
  return (
    <section className="px-3 py-16 lg:px-8 lg:py-24">
      <div className="bg-navy-gradient relative mx-auto max-w-7xl overflow-hidden rounded-[32px] px-5 py-12 sm:px-10 lg:rounded-[44px] lg:px-14 lg:py-20">
        <div className="pointer-events-none absolute -top-32 -start-20 h-80 w-80 rounded-full bg-[#ff7a2f]/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 -end-10 h-80 w-80 rounded-full bg-[#13b5a3]/20 blur-[100px]" />
        <div className="relative">
          <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} light />
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {t.why.items.map((w, i) => {
              const Icon = icons[i];
              return (
                <motion.div key={w.title} variants={item} className="group rounded-[26px] border border-white/10 bg-white/[0.06] p-4 sm:p-6 backdrop-blur transition-colors hover:bg-white/[0.1]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-brand-2 ring-1 ring-white/15 transition-transform group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-[15px] leading-snug font-bold text-white sm:mt-5 sm:text-lg">{w.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:mt-2 sm:text-sm">{w.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
