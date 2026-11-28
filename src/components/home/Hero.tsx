"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, Clock3, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers";
import { waLink } from "@/config/site";
import Button from "@/components/ui/Button";
import Truck3D from "@/components/three/Truck3D";
import Skyline from "@/components/ui/Skyline";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import QuickQuote from "./QuickQuote";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease } });
const icons = [BadgeCheck, ShieldCheck, Clock3];

export default function Hero() {
  const { t, href } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // parallax only on desktop — moving a WebGL canvas while scrolling flickers on phones
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const skyY = useTransform(scrollYProgress, [0, 1], [0, desktop ? 80 : 0]);
  const truckY = useTransform(scrollYProgress, [0, 1], [0, desktop ? -60 : 0]);

  return (
    <>
      <section ref={ref} className="hero-sky grain relative overflow-hidden pt-24 text-white lg:pt-28">
        {/* stars */}
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className="twinkle absolute size-[2px] rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 45}%`, animationDelay: `${(i % 7) * 0.5}s` }} />
          ))}
        </div>
        <motion.div style={{ y: skyY }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] opacity-90">
          <Skyline className="absolute inset-0 size-full" />
        </motion.div>

        <div className="container-x relative grid items-center gap-4 pb-28 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-0 lg:pb-40">
          <div className="relative z-10">
            <motion.p {...up(0)} className="eyebrow eyebrow-light">{t.hero.badge}</motion.p>
            <h1 className="font-display mt-6 text-[44px] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-[60px] lg:text-[66px] xl:text-[72px]">
              <motion.span {...up(0.08)} className="block">{t.hero.title1}</motion.span>
              <motion.span {...up(0.16)} className="block text-brand">{t.hero.title2}</motion.span>
            </h1>
            <motion.p {...up(0.26)} className="mt-6 max-w-lg text-[16px] leading-relaxed text-white/65 sm:text-[18px]">{t.hero.subtitle}</motion.p>
            <motion.div {...up(0.34)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={href("quote")} size="lg">
                {t.hero.ctaPrimary}
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1 rtl:rotate-180 rtl:group-hover/btn:-translate-x-1" />
              </Button>
              <Button href={waLink()} external variant="light" size="lg">
                <WhatsAppIcon className="size-[18px] text-[#3ddc84]" />
                {t.hero.ctaSecondary}
              </Button>
            </motion.div>
            <motion.ul {...up(0.42)} className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
              {t.hero.chips.map((c, i) => {
                const Icon = icons[i];
                return (
                  <li key={c} className="flex items-center gap-2 text-[14px] text-white/75">
                    <Icon className="size-4 text-brand" />
                    {c}
                  </li>
                );
              })}
            </motion.ul>
          </div>

          <motion.div style={{ y: truckY }} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.4, delay: 0.2, ease }} className="relative -mx-5 h-[300px] sm:h-[420px] lg:-me-24 lg:-ms-10 lg:h-[560px]">
            <Truck3D />
          </motion.div>
        </div>
      </section>

      {/* booking widget overlapping the hero */}
      <div className="container-x relative z-20 -mt-20 lg:-mt-24">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }}>
          <QuickQuote />
        </motion.div>
      </div>
    </>
  );
}
