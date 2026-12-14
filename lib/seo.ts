import type { Metadata } from "next";
import { messages, type Locale } from "@/i18n/messages";
import { sitePaths } from "./public-site/routes";

const productionOrigin = "https://liztascon.vinna.studio";

export function getSiteOrigin(): string | undefined {
  const value = process.env.SITE_URL?.trim();
  if (!value) {
    return process.env.VERCEL_ENV === "production"
      ? productionOrigin
      : undefined;
  }
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an HTTPS origin without a path or credentials.",
    );
  }
  return url.origin;
}

export function isIndexable(): boolean {
  return Boolean(getSiteOrigin()) && process.env.VERCEL_ENV !== "preview";
}

export function getLanguageUrls(origin: string, paths: Record<Locale, string>) {
  return {
    es: origin + paths.es,
    en: origin + paths.en,
    "x-default": origin + paths.es,
  };
}

export function getSiteMetadata(
  locale: Locale,
  page: keyof typeof sitePaths = "home",
): Metadata {
  const {
    metadata: homeMetadata,
    business,
    about,
    services,
  } = messages[locale].PublicSite;
  const metadata = page === "services" ? services.metadata : homeMetadata;
  const paths = sitePaths[page];
  const origin = getSiteOrigin();
  const url = origin ? `${origin}${paths[locale]}` : undefined;
  const images = origin
    ? [
        {
          url: `${origin}/businesses/liz-tascon/salon.webp`,
          alt: about.image.alt,
        },
      ]
    : undefined;

  return {
    title: { absolute: metadata.title },
    description: metadata.description,
    metadataBase: origin ? new URL(origin) : undefined,
    alternates: origin
      ? {
          canonical: url,
          languages: getLanguageUrls(origin, paths),
        }
      : undefined,
    openGraph: {
      type: "website",
      title: metadata.title,
      description: metadata.description,
      siteName: `${business.name} ${business.descriptor}`,
      locale: locale === "es" ? "es_ES" : "en_GB",
      alternateLocale: locale === "es" ? "en_GB" : "es_ES",
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
      images,
    },
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png", sizes: "192x192" },
        {
          url: "/templates/nailora/decorations/liz-tascon-favicon.svg",
          type: "image/svg+xml",
          sizes: "any",
        },
      ],
      apple: {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    },
    verification: {
      google: [
        "UoPRv-n3IXXgEKyygRCg3IlZsSjAypZORXg17JZk07I",
        "WG_UmWAuAfBjBDn676lkPXPilLNG6gAtIyvZVy2dSYI",
      ],
    },
    robots: { index: isIndexable(), follow: true },
  };
}
