"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import Reveal, { stagger, item } from "@/components/ui/Reveal";
import Fleet from "@/components/home/Fleet";
import WhyUs from "@/components/home/WhyUs";
import CtaBand from "@/components/home/CtaBand";

export default function AboutPage() {
  const { t } = useLocale();
  return (
    <>
      <PageHero title={t.about.title} subtitle={t.about.subtitle} />
      <section className="py-14 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal><p className="eyebrow">{t.about.storyTitle}</p></Reveal>
          <Reveal><p className="text-xl leading-relaxed font-medium text-ink sm:text-2xl sm:leading-relaxed">{t.about.story}</p></Reveal>
        </div>
        <div className="container-x mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal><p className="eyebrow">{t.about.valuesTitle}</p></Reveal>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
            {t.about.values.map((v, i) => (
              <motion.div key={v.title} variants={item} className="bg-surface p-6">
                <span className="text-sm font-semibold text-brand tabular-nums">0{i + 1}</span>
                <h3 className="mt-3 text-[16px] font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <Fleet />
      <WhyUs />
      <CtaBand />
    </>
  );
}
