import Reveal from "./Reveal";
import { cn } from "@/lib/cn";

export default function SectionHeading({ eyebrow, title, subtitle, center, light }: { eyebrow: string; title: string; subtitle?: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]", light ? "bg-white/10 text-brand-2" : "bg-brand/10 text-brand")}>
        <span className="size-1.5 rounded-full bg-current" />
        {eyebrow}
      </span>
      <h2 className={cn("mt-4 text-[28px] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl", light ? "text-white" : "text-ink")}>{title}</h2>
      {subtitle && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-white/70" : "text-muted")}>{subtitle}</p>}
    </Reveal>
  );
}
