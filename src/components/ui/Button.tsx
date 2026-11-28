"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = {
  href?: string; onClick?: () => void; children: React.ReactNode; variant?: "brand" | "dark" | "ghost" | "wa";
  size?: "md" | "lg"; className?: string; external?: boolean; type?: "button" | "submit"; disabled?: boolean;
};

const MLink = motion.create(Link);

const styles = {
  brand: "bg-brand-gradient text-white shadow-[0_12px_30px_-10px_rgba(255,122,47,0.65)]",
  dark: "bg-ink text-bg",
  ghost: "border border-line bg-surface text-ink",
  wa: "bg-[#25D366] text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.6)]",
};

export default function Button({ href, onClick, children, variant = "brand", size = "md", className, external, type = "button", disabled }: Props) {
  const cls = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold transition-[filter,opacity] hover:brightness-105 disabled:opacity-40",
    size === "lg" ? "h-14 px-7 text-[15px]" : "h-11 px-5 text-sm",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {variant === "brand" && <span className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-shine bg-white/25 blur-md" />}
      <span className="relative flex items-center gap-2">{children}</span>
    </>
  );
  if (href)
    return (
      <MLink href={href} whileTap={{ scale: 0.95 }} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </MLink>
    );
  return (
    <motion.button type={type} disabled={disabled} whileTap={{ scale: 0.95 }} onClick={onClick} className={cls}>
      {inner}
    </motion.button>
  );
}
