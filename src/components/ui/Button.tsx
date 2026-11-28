"use client";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href?: string; onClick?: () => void; children: React.ReactNode; variant?: "brand" | "dark" | "ghost" | "wa" | "light";
  size?: "md" | "lg"; className?: string; external?: boolean; type?: "button" | "submit"; disabled?: boolean;
};

const styles = {
  brand: "bg-brand text-white hover:bg-brand-hover",
  dark: "bg-navy text-white hover:bg-navy-2",
  ghost: "border border-line bg-surface text-ink hover:border-ink/30",
  light: "border border-white/25 text-white hover:bg-white/10",
  wa: "bg-[#1fa855] text-white hover:bg-[#178f47]",
};

export default function Button({ href, onClick, children, variant = "brand", size = "md", className, external, type = "button", disabled }: Props) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors active:translate-y-px disabled:opacity-40",
    size === "lg" ? "h-12 px-6 text-[15px]" : "h-10 px-4 text-sm",
    styles[variant],
    className,
  );
  if (href)
    return (
      <Link href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </Link>
    );
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
