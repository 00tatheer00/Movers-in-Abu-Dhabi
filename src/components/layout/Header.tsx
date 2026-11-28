"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Phone } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LangSwitch from "@/components/ui/LangSwitch";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/** Sits on the dark hero of every page; turns solid navy once you scroll. */
export default function Header() {
  const { t, href } = useLocale();
  const path = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 24));
  const links = [
    { p: "services", label: t.nav.services },
    { p: "areas", label: t.nav.areas },
    { p: "about", label: t.nav.about },
    { p: "track", label: t.nav.track },
    { p: "contact", label: t.nav.contact },
  ];

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy pt-[env(safe-area-inset-top)] lg:transition-[background-color,box-shadow,border-color] lg:duration-500", solid ? "lg:bg-navy/90 lg:shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] lg:backdrop-blur-xl" : "lg:border-transparent lg:bg-transparent")}>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo light />
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur lg:flex">
          {links.map((l) => {
            const active = path?.startsWith(href(l.p));
            return (
              <Link key={l.p} href={href(l.p)} className={cn("relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors", active ? "text-navy" : "text-white/70 hover:text-white")}>
                {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <LangSwitch className="text-white/80 hover:bg-white/10 hover:text-white" />
          <ThemeToggle className="text-white/80 hover:bg-white/10 hover:text-white" />
          <a href={site.phoneHref} aria-label={t.nav.call} className="ms-1 grid size-10 place-items-center rounded-full bg-brand text-brand-ink lg:hidden">
            <Phone className="size-4" />
          </a>
          <div className="ms-2 hidden lg:block">
            <Button href={href("quote")}>{t.nav.getQuote}</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
