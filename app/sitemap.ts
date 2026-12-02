import type { MetadataRoute } from "next";
import { getSiteOrigin, isIndexable } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin || !isIndexable()) return [];
  const languages = { es: `${origin}/`, en: `${origin}/en/` };
  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages },
  }));
}
