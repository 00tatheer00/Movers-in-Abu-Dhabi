"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, MapPin, MessageCircle, FileText } from "lucide-react";
import { useLocale } from "@/components/providers";
import { cn } from "@/lib/cn";

/** iOS‑style tab bar for phones. */
export default function BottomNav() {
  const { t, href } = useLocale();
  const path = usePathname();
  const items = [
    { p: "", label: t.nav.home, Icon: Home },
    { p: "services", label: t.nav.services, Icon: LayoutGrid },
    { p: "quote", label: t.nav.quote, Icon: FileText, primary: true },
    { p: "areas", label: t.nav.areas, Icon: MapPin },
    { p: "contact", label: t.nav.contact, Icon: MessageCircle },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 pb-safe backdrop-blur lg:hidden" aria-label="Main">
      <div className="mx-auto flex max-w-md items-stretch justify-between px-1 pt-1.5">
        {items.map(({ p, label, Icon, primary }) => {
          const active = p ? path?.startsWith(href(p)) : path === href("");
          return (
            <Link key={p} href={href(p)} aria-current={active ? "page" : undefined} className="flex flex-1 flex-col items-center gap-1 py-1">
              <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors", primary ? "bg-brand text-white" : active ? "bg-navy/8 text-navy dark:bg-white/10 dark:text-white" : "text-muted")}>
                <Icon className="size-[19px]" strokeWidth={active || primary ? 2.3 : 1.9} />
              </span>
              <span className={cn("text-[10.5px] font-medium", active ? "text-ink" : "text-muted")}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
