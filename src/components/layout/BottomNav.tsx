"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, LayoutGrid, MapPin, MessageCircle, Truck } from "lucide-react";
import { useLocale } from "@/components/providers";
import { cn } from "@/lib/cn";

/** Floating dark tab bar for phones — app feel. */
export default function BottomNav() {
  const { t, href } = useLocale();
  const path = usePathname();
  const items = [
    { p: "", label: t.nav.home, Icon: Home },
    { p: "services", label: t.nav.services, Icon: LayoutGrid },
    { p: "quote", label: t.nav.quote, Icon: Truck },
    { p: "areas", label: t.nav.areas, Icon: MapPin },
    { p: "contact", label: t.nav.contact, Icon: MessageCircle },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 px-3 pb-safe lg:hidden" aria-label="Main">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-[22px] border border-white/10 bg-navy/95 p-1.5 shadow-[0_20px_40px_-12px_rgba(11,26,51,0.55)] backdrop-blur-xl">
        {items.map(({ p, label, Icon }) => {
          const active = p ? !!path?.startsWith(href(p)) : path === href("");
          return (
            <Link key={p} href={href(p)} aria-current={active ? "page" : undefined} className="relative flex flex-1 flex-col items-center gap-0.5 py-2">
              {active && <motion.span layoutId="tab-bg" className="absolute inset-0 rounded-[16px] bg-brand" transition={{ type: "spring", bounce: 0.22, duration: 0.5 }} />}
              <Icon className={cn("relative size-[20px] transition-colors", active ? "text-navy" : "text-white/60")} strokeWidth={active ? 2.3 : 1.9} />
              <span className={cn("relative text-[10.5px] font-semibold transition-colors", active ? "text-navy" : "text-white/55")}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
