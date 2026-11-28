"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLocale } from "@/components/providers";
import Reveal from "./Reveal";

export default function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  const { t, href } = useLocale();
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-x py-10 lg:py-16">
        <Reveal className="max-w-3xl">
          <nav className="flex items-center gap-1.5 text-sm text-muted" aria-label="Breadcrumb">
            <Link href={href()} className="hover:text-ink">{t.nav.home}</Link>
            <ChevronRight className="size-3.5 rtl:rotate-180" />
            <span className="text-ink">{title.split(/[,.،]/)[0]}</span>
          </nav>
          <h1 className="mt-4 text-[32px] leading-[1.1] font-bold tracking-[-0.025em] text-ink sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 text-[16px] leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
