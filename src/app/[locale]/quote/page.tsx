import { Suspense } from "react";
import { pageMeta } from "@/lib/meta";
import QuotePage from "./QuotePage";

export const generateMetadata = pageMeta((t) => [t.quote.title, t.quote.subtitle], "quote");
export default function Page() {
  return <Suspense><QuotePage /></Suspense>;
}
