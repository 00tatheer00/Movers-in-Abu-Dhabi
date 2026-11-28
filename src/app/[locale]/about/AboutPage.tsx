"use client";
import { motion } from "framer-motion";
import { Home, HandCoins, MessagesSquare } from "lucide-react";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import Reveal, { stagger, item } from "@/components/ui/Reveal";
import Truck3D from "@/components/three/Truck3D";
import WhyUs from "@/components/home/WhyUs";
import CtaBand from "@/components/home/CtaBand";

const icons = [Home, HandCoins, MessagesSquare];

export default function AboutPage() {
  const { t } = useLocale();
  return (
    <>
      <PageHero title={t.about.title} subtitle={t.about.subtitle} />
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand">{t.about.storyTitle}</span>
          <p className="mt-4 text-xl leading-relaxed font-semibold text-ink sm:text-2xl">{t.about.story}</p>
        </Reveal>
        <div className="bg-navy-gradient h-[320px] overflow-hidden rounded-[32px] sm:h-[400px]">
          <Truck3D />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal><h2 className="text-3xl font-extrabold text-ink">{t.about.valuesTitle}</h2></Reveal>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-6 grid gap-4 md:grid-cols-3">
          {t.about.values.map((v, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={v.title} variants={item} className="rounded-[28px] border border-line bg-surface p-6 shadow-soft">
                <span className="bg-brand-gradient grid size-12 place-items-center rounded-2xl text-white"><Icon className="size-6" /></span>
                <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
      <WhyUs />
      <CtaBand />
    </>
  );
}
