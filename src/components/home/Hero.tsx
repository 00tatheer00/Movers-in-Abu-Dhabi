"use client";
import { motion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import { useLocale } from "@/components/providers";
import { waLink } from "@/config/site";
import Button from "@/components/ui/Button";
import Truck3D from "@/components/three/Truck3D";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { t, href } = useLocale();
  const up = (d: number) => ({ initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } });
  return (
    <section className="px-3 pt-1 lg:px-8 lg:pt-2">
      <div className="bg-navy-gradient relative mx-auto max-w-7xl overflow-hidden rounded-[32px] lg:rounded-[44px]">
        {/* glows */}
        <div className="pointer-events-none absolute -bottom-40 start-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#ff7a2f]/35 blur-[110px] rtl:translate-x-1/2" />
        <div className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-[#2850b8]/50 blur-[90px]" />
        <div className="grid-dots pointer-events-none absolute inset-0 opacity-[0.35] [--line:rgba(255,255,255,0.09)]" />

        <div className="relative grid items-center gap-2 px-5 pt-8 pb-4 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-14 lg:py-16">
          <div>
            <motion.span {...up(0)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ade80] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#4ade80]" />
              </span>
              {t.hero.badge}
            </motion.span>

            <h1 className="mt-4 text-[36px] leading-[1.05] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[68px]">
              <motion.span {...up(0.08)} className="block">{t.hero.title1}</motion.span>
              <motion.span {...up(0.16)} className="text-gradient block pb-1">{t.hero.title2}</motion.span>
              <motion.span {...up(0.24)} className="block">{t.hero.title3}</motion.span>
            </h1>

            <motion.p {...up(0.32)} className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70 sm:text-lg">
              {t.hero.subtitle}
            </motion.p>

            <motion.ul {...up(0.4)} className="mt-4 hidden flex-wrap gap-2 sm:flex">
              {t.hero.chips.map((c) => (
                <li key={c} className="flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/10">
                  <Check className="size-3.5 text-brand-2" strokeWidth={3} />
                  {c}
                </li>
              ))}
            </motion.ul>

            <motion.div {...up(0.48)} className="mt-7 hidden flex-wrap gap-3 sm:flex">
              <Button href={href("quote")} size="lg">
                {t.hero.ctaPrimary}
                <ArrowRight className="size-5 rtl:rotate-180" />
              </Button>
              <Button href={waLink()} external variant="wa" size="lg">
                <WhatsAppIcon className="size-5" />
                {t.hero.ctaSecondary}
              </Button>
            </motion.div>

            <motion.div {...up(0.56)} className="mt-7 hidden items-center gap-3 sm:flex">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {["#ffb340", "#ff7a2f", "#13b5a3", "#6d8bff"].map((c, i) => (
                  <span key={c} className="grid size-9 place-items-center rounded-full text-xs font-bold text-white ring-2 ring-[#0f2557]" style={{ background: c }}>
                    {["S", "A", "J", "F"][i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-brand-2">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}</div>
                <p className="mt-0.5 text-xs text-white/60">{t.hero.rating}</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            className="relative -mx-5 -mt-4 h-[290px] sm:mx-0 sm:mt-0 sm:h-[420px] lg:h-[540px]"
          >
            <Truck3D />
          </motion.div>

          {/* mobile CTAs — app-style full-width */}
          <motion.div {...up(0.5)} className="grid grid-cols-1 gap-2.5 pb-3 sm:hidden">
            <Button href={href("quote")} size="lg" className="w-full">
              {t.hero.ctaPrimary}
              <ArrowRight className="size-5 rtl:rotate-180" />
            </Button>
            <Button href={waLink()} external variant="wa" size="lg" className="w-full">
              <WhatsAppIcon className="size-5" />
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
