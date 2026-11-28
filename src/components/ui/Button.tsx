"use client";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href?: string; onClick?: () => void; children: React.ReactNode; variant?: "brand" | "dark" | "ghost" | "wa" | "light";
  size?: "md" | "lg"; className?: string; external?: boolean; type?: "button" | "submit"; disabled?: boolean;
};

const styles = {
  brand: "bg-brand text-brand-ink hover:bg-brand-hover shadow-[0_10px_30px_-10px_rgba(242,169,59,0.6)]",
  dark: "bg-navy text-white hover:bg-navy-2 dark:bg-white dark:text-navy",
  ghost: "border border-line bg-surface text-ink hover:border-ink/30",
  light: "border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/10",
  wa: "bg-[#1fa855] text-white hover:bg-[#178f47]",
};

export default function Button({ href, onClick, children, variant = "brand", size = "md", className, external, type = "button", disabled }: Props) {
  const cls = cn(
    "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 active:scale-[0.97] disabled:opacity-40",
    size === "lg" ? "h-[52px] px-7 text-[15px]" : "h-10 px-5 text-sm",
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
