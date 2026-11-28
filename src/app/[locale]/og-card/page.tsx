import type { Metadata } from "next";
import OgCard from "./OgCard";

// Not a real page: only used to render the social preview images.
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function Page() { return <OgCard />; }
