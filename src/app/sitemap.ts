import type { MetadataRoute } from "next";
import { locales, site } from "@/config/site";

export const dynamic = "force-static";

const paths = ["", "services", "quote", "areas", "about", "contact", "track"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${site.url}/${l}/${p ? `${p}/` : ""}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "quote" ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}/${p ? `${p}/` : ""}`])) },
    })),
  );
}
