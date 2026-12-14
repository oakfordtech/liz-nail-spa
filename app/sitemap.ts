import type { MetadataRoute } from "next";
import { sitePaths } from "@/lib/public-site/routes";
import { getLanguageUrls, getSiteOrigin, isIndexable } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin || !isIndexable()) return [];
  return Object.values(sitePaths).flatMap((paths) => {
    const languages = getLanguageUrls(origin, paths);
    return [languages.es, languages.en].map((url) => ({
      url,
      alternates: { languages },
    }));
  });
}
