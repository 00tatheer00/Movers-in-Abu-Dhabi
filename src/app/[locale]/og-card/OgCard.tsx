"use client";
// Link-preview card. Rendered by `npm run og` (scripts/make-og.js) into /public/og/*.jpg.
import { ArrowRight, BadgeCheck, Clock3, ShieldCheck } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";
import { LogoMark } from "@/components/ui/Logo";
import Skyline from "@/components/ui/Skyline";
import Truck3D from "@/components/three/Truck3D";

export default function OgCard() {
  const { t, locale } = useLocale();
  const icons = [BadgeCheck, ShieldCheck, Clock3];
  return (
    <div id="og" className="hero-sky grain relative overflow-hidden text-white" style={{ width: 1200, height: 630 }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <span key={i} className="absolute size-[2px] rounded-full bg-white/70" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 50}%` }} />
      ))}
      <Skyline className="absolute inset-x-0 bottom-0 h-[230px] w-full opacity-90" />
      <div className="absolute top-[70px] end-[-40px] h-[470px] w-[640px]"><Truck3D /></div>
      <div className="relative flex h-full flex-col px-[72px] py-[64px]" style={{ maxWidth: 780 }}>
        <div className="flex items-center gap-3.5">
          <LogoMark className="size-[54px]" />
          <div>
            <p className="font-display text-[28px] leading-none font-semibold">{site.name[locale]}</p>
            <p className="mt-1.5 text-[13px] tracking-[0.25em] text-white/55 uppercase">{locale === "ar" ? "أبوظبي" : "Abu Dhabi · UAE"}</p>
          </div>
        </div>
        <h1 className="font-display mt-12 text-[62px] leading-[1.04] font-semibold tracking-[-0.035em]">
          {t.hero.title1}
          <br />
          <span className="text-brand">{t.hero.title2}</span>
        </h1>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
          {t.hero.chips.map((c, i) => {
            const Icon = icons[i];
            return (
              <span key={c} className="flex items-center gap-2 text-[18px] text-white/80">
                <Icon className="size-5 text-brand" /> {c}
              </span>
            );
          })}
        </div>
        <span className="mt-auto inline-flex h-[58px] items-center gap-2.5 self-start rounded-full bg-brand px-8 text-[20px] font-semibold text-navy">
          {t.hero.ctaPrimary} <ArrowRight className="size-5 rtl:rotate-180" />
        </span>
      </div>
    </div>
  );
}
