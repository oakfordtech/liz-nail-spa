import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/messages";
import { NailoraSite } from "@/components/public-site/nailora/site";
import { PublicSiteStructuredData } from "@/components/public-site/structured-data";
import { getLizTasconFixture } from "@/lib/public-site/fixtures/liz-tascon";
import { sitePaths } from "@/lib/public-site/routes";
import { getSiteOrigin } from "@/lib/seo";

export async function LandingPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const content = await getLizTasconFixture(sitePaths.services[locale]);
  const origin = getSiteOrigin();
  const data = content.structuredData
    ? {
        ...content.structuredData,
        ...(origin
          ? {
              "@id": `${origin}/#business`,
              url: `${origin}/`,
              logo: {
                "@type": "ImageObject",
                url: `${origin}/businesses/liz-tascon/logo.png`,
                width: 1200,
                height: 270,
              },
              image: `${origin}/businesses/liz-tascon/salon.webp`,
            }
          : {}),
      }
    : undefined;
  const website = origin
    ? {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: `${content.business.name} ${content.business.descriptor}`,
        alternateName: content.business.name,
        url: `${origin}/`,
        inLanguage: ["es", "en"],
        publisher: { "@id": `${origin}/#business` },
      }
    : undefined;

  return (
    <>
      {data ? <PublicSiteStructuredData data={data} /> : null}
      {website ? <PublicSiteStructuredData data={website} /> : null}
      <NailoraSite content={content} />
    </>
  );
}
