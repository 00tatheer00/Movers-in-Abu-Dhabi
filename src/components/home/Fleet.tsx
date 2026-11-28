"use client";
import { useLocale } from "@/components/providers";
import SectionHeading from "@/components/ui/SectionHeading";
import Truck3D from "@/components/three/Truck3D";
import Reveal from "@/components/ui/Reveal";

export default function Fleet() {
  const { t } = useLocale();
  return (
    <section className="border-y border-line bg-surface py-16 lg:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow={t.fleet.eyebrow} title={t.fleet.title} subtitle={t.fleet.text} />
        <Reveal>
          <div className="h-[280px] overflow-hidden rounded-xl border border-line bg-gradient-to-b from-[#f0f2f4] to-[#e1e5ea] sm:h-[400px] lg:h-[460px] dark:from-[#152033] dark:to-[#0f1828]">
            <Truck3D />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
