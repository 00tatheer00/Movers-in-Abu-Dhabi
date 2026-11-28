import Reveal from "./Reveal";
import { cn } from "@/lib/cn";

export default function SectionHeading({ eyebrow, title, subtitle, center, light }: { eyebrow: string; title: string; subtitle?: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={cn("mt-3 text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-balance sm:text-[38px]", light ? "text-white" : "text-ink")}>{title}</h2>
      {subtitle && <p className={cn("mt-4 text-[15px] leading-relaxed sm:text-[17px]", light ? "text-white/70" : "text-muted")}>{subtitle}</p>}
    </Reveal>
  );
}
