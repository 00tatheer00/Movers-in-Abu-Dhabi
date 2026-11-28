"use client";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { useLocale } from "@/components/providers";
import { site, waLink } from "@/config/site";
import Logo from "@/components/ui/Logo";
import { WhatsAppIcon } from "./FloatingWhatsApp";

export default function Footer() {
  const { t, href, locale } = useLocale();
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold text-ink">{t.footer.company}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {[["services", t.nav.services], ["areas", t.nav.areas], ["about", t.nav.about]].map(([p, l]) => (
              <li key={p}><Link className="hover:text-brand" href={href(p)}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-ink">{t.footer.help}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {[["quote", t.nav.getQuote], ["track", t.nav.track], ["contact", t.nav.contact]].map(([p, l]) => (
              <li key={p}><Link className="hover:text-brand" href={href(p)}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-ink">{t.footer.reach}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li><a href={site.phoneHref} className="flex items-center gap-2 hover:text-brand"><Phone className="size-4" /><span dir="ltr">{site.phone}</span></a></li>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand"><WhatsAppIcon className="size-4" />{t.nav.whatsapp}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand"><Mail className="size-4" />{site.email}</a></li>
            <li className="flex items-center gap-2"><MapPin className="size-4" />{site.city[locale]}</li>
            <li className="flex items-center gap-2"><Clock className="size-4" />{site.hours[locale]}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name[locale]}. {t.footer.rights}
      </div>
    </footer>
  );
}
