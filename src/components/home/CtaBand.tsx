"use client";
import { ArrowRight, Phone } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Skyline from "@/components/ui/Skyline";

export default function CtaBand() {
  const { t, href } = useLocale();
  return (
    <section className="px-3 pb-20 lg:px-8 lg:pb-28">
      <Reveal className="hero-sky grain relative mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 pt-16 pb-40 text-center text-white sm:px-12 lg:pt-24 lg:pb-52">
        <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-80 lg:h-56" />
        <div className="relative">
          <h2 className="font-display mx-auto max-w-2xl text-[36px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[60px]">{t.cta.title}</h2>
          <p className="mx-auto mt-5 max-w-lg text-white/65 sm:text-lg">{t.cta.subtitle}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={href("quote")} size="lg">
              {t.cta.primary}
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1 rtl:rotate-180" />
            </Button>
            <Button href={site.phoneHref} variant="light" size="lg">
              <Phone className="size-4" />
              <span dir="ltr">{site.phone}</span>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
