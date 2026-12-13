import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/messages";
import { NailoraSite } from "@/components/public-site/nailora/site";
import { getLizTasconFixture } from "@/lib/public-site/fixtures/liz-tascon";
import { sitePaths } from "@/lib/public-site/routes";

export async function ServicesPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const content = await getLizTasconFixture(sitePaths.services[locale]);
  return (
    <NailoraSite
      content={content}
      page="services"
      homeHref={sitePaths.home[locale]}
    />
  );
}
