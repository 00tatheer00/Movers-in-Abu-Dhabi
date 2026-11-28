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
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          <Reveal><h2 className="text-xl font-extrabold text-ink">{t.areas.city}</h2></Reveal>
          <div className="mt-4"><AreaChips zone="city" /></div>
          <Reveal><h2 className="mt-10 text-xl font-extrabold text-ink">{t.areas.uae}</h2></Reveal>
          <div className="mt-4"><AreaChips zone="uae" /></div>
        </div>
        <MapCard />
      </section>
      <CtaBand />
    </>
  );
}
