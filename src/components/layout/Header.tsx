"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Mail, Phone } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LangSwitch from "@/components/ui/LangSwitch";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function Header() {
  const { t, href, locale } = useLocale();
  const path = usePathname();
  const links = [
    { p: "services", label: t.nav.services },
    { p: "areas", label: t.nav.areas },
    { p: "about", label: t.nav.about },
    { p: "track", label: t.nav.track },
    { p: "contact", label: t.nav.contact },
  ];

  return (
    <>
      {/* utility bar — desktop */}
      <div className="hidden bg-navy text-[13px] text-white/75 lg:block">
        <div className="container-x flex h-9 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" /><span dir="ltr">{site.phone}</span></a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white"><Mail className="size-3.5" />{site.email}</a>
            <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{site.hours[locale]}</span>
          </div>
          <LangSwitch className="h-7 text-white/85 hover:text-white" />
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-surface/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = path?.startsWith(href(l.p));
              return (
                <Link key={l.p} href={href(l.p)} className={cn("relative px-3.5 py-2 text-[15px] font-medium transition-colors", active ? "text-ink" : "text-muted hover:text-ink")}>
                  {l.label}
                  {active && <span className="absolute inset-x-3.5 -bottom-[17px] h-0.5 bg-brand" />}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-1.5">
            <LangSwitch className="text-ink-soft hover:bg-bg-soft lg:hidden" />
            <ThemeToggle />
            <a href={site.phoneHref} aria-label={t.nav.call} className="grid size-9 place-items-center rounded-lg bg-navy text-white lg:hidden">
              <Phone className="size-4" />
            </a>
            <div className="hidden items-center gap-2 lg:flex">
              <Button href={href("quote")}>{t.nav.getQuote}</Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
