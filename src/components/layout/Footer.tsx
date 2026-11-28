"use client";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site, waLink } from "@/config/site";
import Logo from "@/components/ui/Logo";
import { WhatsAppIcon } from "./FloatingWhatsApp";

export default function Footer() {
  const { t, href, locale } = useLocale();
  const col = (title: string, items: [string, string][]) => (
    <div>
      <h3 className="font-display text-[15px] font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-white/60">
        {items.map(([p, l]) => (
          <li key={p}><Link className="transition-colors hover:text-white" href={href(p)}>{l}</Link></li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="bg-[#08142a] text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{t.footer.tagline}</p>
        </div>
        {col(t.footer.company, [["services", t.nav.services], ["areas", t.nav.areas], ["about", t.nav.about]])}
        {col(t.footer.help, [["quote", t.nav.getQuote], ["track", t.nav.track], ["contact", t.nav.contact]])}
        <div>
          <h3 className="font-display text-[15px] font-semibold text-white">{t.footer.reach}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            <li><a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-white"><Phone className="size-4" /><span dir="ltr">{site.phone}</span></a></li>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white"><WhatsAppIcon className="size-4" />{t.nav.whatsapp}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-white"><Mail className="size-4" />{site.email}</a></li>
            <li className="flex items-center gap-2.5"><MapPin className="size-4" />{site.city[locale]}</li>
            <li className="flex items-center gap-2.5"><Clock className="size-4" />{site.hours[locale]}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name[locale]}. {t.footer.rights}</span>
          <span>{site.city[locale]}</span>
        </div>
      </div>
    </footer>
  );
}
