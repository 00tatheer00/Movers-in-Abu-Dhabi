"use client";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLocale } from "@/components/providers";
import { waLink } from "@/config/site";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import QuickQuote from "./QuickQuote";

const ease = [0.25, 0.1, 0.25, 1] as const;
const up = (d: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay: d, ease } });

export default function Hero() {
  const { t, href } = useLocale();
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-x grid gap-10 pt-10 pb-12 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-20">
        <div>
          <motion.p {...up(0)} className="eyebrow">{t.hero.badge}</motion.p>
          <motion.h1 {...up(0.05)} className="mt-4 text-[33px] leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-[54px] lg:text-[60px]">
            {t.hero.title1}
            <br />
            <span className="text-muted">{t.hero.title2}</span>
          </motion.h1>
          <motion.p {...up(0.1)} className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted sm:text-lg">{t.hero.subtitle}</motion.p>
          <motion.div {...up(0.15)} className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={href("quote")} size="lg">
              {t.hero.ctaPrimary}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Button>
            <Button href={waLink()} external variant="ghost" size="lg">
              <WhatsAppIcon className="size-[18px] text-[#1fa855]" />
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>
          <motion.ul {...up(0.2)} className="mt-8 grid gap-2.5 sm:grid-cols-3 sm:gap-4">
            {t.hero.chips.map((c) => (
              <li key={c} className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-teal/12 text-teal"><Check className="size-3" strokeWidth={3} /></span>
                {c}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div {...up(0.12)}>
          <QuickQuote className="lg:ms-auto lg:max-w-[440px]" />
        </motion.div>
      </div>
    </section>
  );
}
