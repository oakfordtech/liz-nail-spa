import type { Metadata } from "next";
import { messages, type Locale } from "@/i18n/messages";

export function getSiteOrigin(): string | undefined {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;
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

export function getSiteMetadata(locale: Locale): Metadata {
  const { metadata, business, about } = messages[locale].PublicSite;
  const origin = getSiteOrigin();
  const url = origin ? `${origin}${locale === "es" ? "/" : "/en/"}` : undefined;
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
          languages: {
            es: `${origin}/`,
            en: `${origin}/en/`,
            "x-default": `${origin}/`,
          },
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
      icon: { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    },
    verification: {
      google: "UoPRv-n3IXXgEKyygRCg3IlZsSjAypZORXg17JZk07I",
    },
    robots: { index: isIndexable(), follow: true },
  };
}
