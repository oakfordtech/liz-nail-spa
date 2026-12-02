import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/messages";
import { NailoraSite } from "@/components/public-site/nailora/site";
import { PublicSiteStructuredData } from "@/components/public-site/structured-data";
import { getLizTasconFixture } from "@/lib/public-site/fixtures/liz-tascon";
import { getSiteOrigin } from "@/lib/seo";

export async function LandingPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const content = await getLizTasconFixture();
  const origin = getSiteOrigin();
  const data = content.structuredData
    ? {
        ...content.structuredData,
        ...(origin
          ? {
              url: `${origin}${locale === "es" ? "/" : "/en/"}`,
              image: `${origin}/businesses/liz-tascon/salon.webp`,
            }
          : {}),
      }
    : undefined;

  return (
    <>
      {data ? <PublicSiteStructuredData data={data} /> : null}
      <NailoraSite content={content} />
    </>
  );
}
