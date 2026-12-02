import type { MetadataRoute } from "next";
import { getSiteOrigin, isIndexable } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: origin && isIndexable() ? `${origin}/sitemap.xml` : undefined,
  };
}
