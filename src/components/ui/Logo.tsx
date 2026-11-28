"use client";
import Link from "next/link";
import { useLocale } from "@/components/providers";
import { site } from "@/config/site";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="9" fill="#0e2440" />
      <path d="M8.5 13.5h15v12h-15z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M23.5 17.5h5l3.5 4.5v3.5h-8.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="13.5" cy="27" r="2.6" fill="#0e2440" stroke="#fff" strokeWidth="2.2" />
      <circle cx="27.5" cy="27" r="2.6" fill="#0e2440" stroke="#fff" strokeWidth="2.2" />
      <path d="M11.5 18h7" stroke="#e2581d" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ light }: { light?: boolean }) {
  const { locale, href } = useLocale();
  return (
    <Link href={href()} className="flex items-center gap-2.5" aria-label={site.name[locale]}>
      <LogoMark className="size-9" />
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap text-[16px] font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>{site.name[locale]}</span>
        <span className={`mt-1 whitespace-nowrap text-[10.5px] font-medium tracking-[0.14em] uppercase ${light ? "text-white/60" : "text-muted"}`}>{locale === "ar" ? "أبوظبي" : "Abu Dhabi"}</span>
      </span>
    </Link>
  );
}
