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

/**
 * Desktop: live 3D scene, rendered only while on screen.
 * Phones/tablets: a pre-rendered still of the same scene (public/img/truck-night.webp).
 * Mobile browsers flash transparent WebGL canvases while scrolling, so we don't use one there.
 */
export default function Truck3D() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "live" | "still">("pending");
  const [active, setActive] = useState(true);

  useEffect(() => {
    const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    setMode(touch ? "still" : "live");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || mode !== "live") return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, [mode]);

  return (
    <div ref={ref} className="size-full [contain:strict]">
      {mode === "live" && <Scene active={active} />}
      {mode === "still" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/img/truck-night.webp" alt="" width={947} height={698} decoding="async" className="size-full object-contain" />
      )}
    </div>
  );
}
