"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import Reveal, { stagger, item } from "@/components/ui/Reveal";
import Truck3D from "@/components/three/Truck3D";
import SectionHeading from "@/components/ui/SectionHeading";
import WhyUs from "@/components/home/WhyUs";
import CtaBand from "@/components/home/CtaBand";

export default function AboutPage() {
  const { t } = useLocale();
  return (
    <>
      <PageHero title={t.about.title} subtitle={t.about.subtitle} />
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal><p className="eyebrow">{t.about.storyTitle}</p></Reveal>
          <Reveal><p className="font-display text-[22px] leading-[1.5] font-medium tracking-tight text-ink sm:text-[30px]">{t.about.story}</p></Reveal>
        </div>
        <div className="container-x mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal><p className="eyebrow">{t.about.valuesTitle}</p></Reveal>
          <motion.div variants={stagger} initial="hidden" data-reveal whileInView="show" viewport={{ once: true }} className="grid gap-4 md:grid-cols-3">
            {t.about.values.map((v, i) => (
              <motion.div key={v.title} data-reveal variants={item} className="rounded-[24px] border border-line bg-surface p-7">
                <span className="font-display text-3xl font-semibold text-brand tabular-nums">0{i + 1}</span>
                <h3 className="font-display mt-4 text-[19px] font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <section className="pb-20 lg:pb-28">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow={t.fleet.eyebrow} title={t.fleet.title} subtitle={t.fleet.text.split(" — ")[0] + "."} />
          <Reveal><div className="hero-sky h-[300px] overflow-hidden rounded-[32px] sm:h-[420px]"><Truck3D /></div></Reveal>
        </div>
      </section>
      <WhyUs />
      <CtaBand />
    </>
  );
}
