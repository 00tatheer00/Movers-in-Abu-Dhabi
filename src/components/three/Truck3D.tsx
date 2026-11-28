"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/Logo";

const Scene = dynamic(() => import("./TruckScene"), {
  ssr: false,
  loading: () => (
    <div className="grid size-full place-items-center">
      <LogoMark className="size-10 opacity-40" />
    </div>
  ),
});

/** Renders the 3D scene only while it is on screen (saves battery, keeps scrolling smooth). */
export default function Truck3D() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="size-full [contain:strict]">
      <Scene active={active} />
    </div>
  );
}
