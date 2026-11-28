"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Phone } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LangSwitch from "@/components/ui/LangSwitch";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function Header() {
  const { t, href } = useLocale();
  const path = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  const links = [
    { p: "", label: t.nav.home },
    { p: "services", label: t.nav.services },
    { p: "areas", label: t.nav.areas },
    { p: "about", label: t.nav.about },
    { p: "track", label: t.nav.track },
    { p: "contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 pt-[env(safe-area-inset-top)]">
      <div className={cn("transition-all duration-300", scrolled ? "glass border-b border-line shadow-soft" : "bg-transparent")}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-20 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-1 rounded-full border border-line bg-surface/70 p-1 lg:flex">
            {links.map((l) => {
              const active = path === href(l.p);
              return (
                <Link key={l.p} href={href(l.p)} className={cn("relative rounded-full px-4 py-2 text-sm font-semibold transition-colors", active ? "text-white" : "text-ink-soft hover:text-ink")}>
                  {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} />}
                  <span className="relative">{l.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <ThemeToggle />
            <a href={site.phoneHref} aria-label={t.nav.call} className="grid size-10 place-items-center rounded-full bg-ink text-bg transition active:scale-90 lg:hidden">
              <Phone className="size-[18px]" />
            </a>
            <span className="hidden lg:block"><Button href={href("quote")}>{t.nav.getQuote}</Button></span>
          </div>
        </div>
      </div>
    </header>
  );
}
