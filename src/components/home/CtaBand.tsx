"use client";
import { ArrowRight, Phone } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function CtaBand() {
  const { t, href } = useLocale();
  return (
    <section className="bg-navy-2 py-14 text-white lg:py-20">
      <Reveal className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-[28px] leading-tight font-bold tracking-[-0.02em] sm:text-[38px]">{t.cta.title}</h2>
          <p className="mt-3 text-white/70 sm:text-lg">{t.cta.subtitle}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={href("quote")} size="lg">
            {t.cta.primary}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Button>
          <Button href={site.phoneHref} variant="light" size="lg">
            <Phone className="size-4" />
            <span dir="ltr">{site.phone}</span>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
