import type { MetadataRoute } from "next";
import { sitePaths } from "@/lib/public-site/routes";
import { getSiteOrigin, isIndexable } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin || !isIndexable()) return [];
  return Object.values(sitePaths).flatMap(({ es, en }) => {
    const languages = { es: origin + es, en: origin + en };
    return Object.values(languages).map((url) => ({
      url,
      alternates: { languages },
    }));
  });
}
