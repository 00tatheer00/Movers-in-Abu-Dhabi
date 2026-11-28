"use client";
import dynamic from "next/dynamic";
import { LogoMark } from "@/components/ui/Logo";

const Scene = dynamic(() => import("./TruckScene"), {
  ssr: false,
  loading: () => (
    <div className="grid size-full place-items-center">
      <LogoMark className="size-10 opacity-40" />
    </div>
  ),
});

export default function Truck3D() {
  return <Scene />;
}
