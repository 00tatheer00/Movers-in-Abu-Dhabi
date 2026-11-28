"use client";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import { waLink } from "@/config/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";

export default function CtaBand() {
  const { t, href } = useLocale();
  return (
    <section className="px-3 py-16 lg:px-8 lg:py-24">
      <Reveal className="bg-brand-gradient relative mx-auto max-w-7xl overflow-hidden rounded-[32px] px-6 py-12 text-center sm:px-12 lg:rounded-[44px] lg:py-20">
        <div className="grid-dots pointer-events-none absolute inset-0 opacity-40 [--line:rgba(255,255,255,0.25)]" />
        <div className="pointer-events-none absolute -bottom-24 start-1/2 h-60 w-[500px] -translate-x-1/2 rounded-full bg-white/30 blur-3xl rtl:translate-x-1/2" />
        <div className="relative">
          <h2 className="text-[32px] leading-tight font-extrabold tracking-tight text-white sm:text-5xl">{t.cta.title}</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85 sm:text-lg">{t.cta.subtitle}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={href("quote")} variant="dark" size="lg">
              {t.cta.primary}
              <ArrowRight className="size-5 rtl:rotate-180" />
            </Button>
            <Button href={waLink()} external variant="ghost" size="lg" className="!border-white/40 !bg-white/15 !text-white backdrop-blur">
              <WhatsAppIcon className="size-5" />
              {t.cta.secondary}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
