"use client";
import Link from "next/link";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="11" fill="#f2a93b" />
      <path d="M8.5 13.5h15v12h-15z" fill="#0b1a33" />
      <path d="M23.5 17.5h5l3.5 4.5v3.5h-8.5z" fill="#0b1a33" />
      <path d="M25.3 19.3h2.6l2 2.7h-4.6z" fill="#f2a93b" />
      <circle cx="13.5" cy="27" r="2.9" fill="#f2a93b" stroke="#0b1a33" strokeWidth="2.2" />
      <circle cx="27.5" cy="27" r="2.9" fill="#f2a93b" stroke="#0b1a33" strokeWidth="2.2" />
    </svg>
  );
}

export default function Logo({ light }: { light?: boolean }) {
  const { locale, href } = useLocale();
  return (
    <Link href={href()} className="group flex items-center gap-2.5" aria-label={site.name[locale]}>
      <LogoMark className="size-9 transition-transform duration-500 group-hover:-rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span className={`font-display whitespace-nowrap text-[18px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>{site.name[locale]}</span>
        <span className={`mt-1 whitespace-nowrap text-[10px] font-medium tracking-[0.22em] uppercase ${light ? "text-white/55" : "text-muted"}`}>{locale === "ar" ? "أبوظبي" : "Abu Dhabi"}</span>
      </span>
    </Link>
  );
}
