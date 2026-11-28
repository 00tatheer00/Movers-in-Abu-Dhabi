"use client";
import { useLocale } from "@/components/providers";
import PageHero from "@/components/ui/PageHero";
import { AreaChips, MapCard } from "@/components/home/AreasPreview";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/home/CtaBand";

export default function AreasPage() {
  const { t } = useLocale();
  return (
    <>
      <PageHero title={t.areas.title} subtitle={t.areas.subtitle} />
      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-sm font-semibold text-ink">{t.areas.city}</h2>
            <div className="mt-2"><AreaChips zone="city" /></div>
            <h2 className="mt-10 text-sm font-semibold text-ink">{t.areas.uae}</h2>
            <div className="mt-2"><AreaChips zone="uae" /></div>
          </div>
          <Reveal><MapCard /><p className="mt-4 text-sm text-muted">{t.areas.cta}</p></Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
