import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import type { PublicSiteContent } from "@/lib/public-site/types";
import {
  resolveNailoraBranding,
  type NailoraPalette,
} from "@/lib/public-site/nailora-palette";
import { NailoraHeader } from "./header";
import { NailoraFooter } from "./footer";
import { NailoraAbout } from "./sections/about";
import { NailoraClosing } from "./sections/closing";
import { NailoraGallery } from "./sections/gallery";
import { NailoraHero } from "./sections/hero";
import {
  NailoraServiceCategories,
  NailoraServiceCatalog,
} from "./sections/services";
import styles from "./site.module.css";

const displayFont = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nailora-display",
});

const bodyFont = Plus_Jakarta_Sans({
  weight: "500",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nailora-body",
});

export function NailoraSite({
  content,
  palette = resolveNailoraBranding(content.branding).palette,
}: {
  content: PublicSiteContent;
  palette?: NailoraPalette;
}) {
  const t = useTranslations("PublicSitePlatform");
  const navigation = {
    ...content.navigation,
    items: content.navigation.items.filter(
      (item) =>
        item.href !== "#services" || content.services.categories.length > 0,
    ),
  };
  const style = Object.fromEntries(
    Object.entries(palette).map(([role, color]) => [
      `--nailora-${role}`,
      color,
    ]),
  ) as CSSProperties;
  return (
    <div
      style={style}
      className={`${styles.site} ${displayFont.variable} ${bodyFont.variable}`}
    >
      <a className={styles.skipLink} href="#main-content">
        {t("skipLink")}
      </a>
      <NailoraHeader business={content.business} navigation={navigation} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <NailoraHero hero={content.hero}>
          <NailoraGallery gallery={content.gallery} />
        </NailoraHero>
        <NailoraAbout about={content.about} />
        <NailoraServiceCategories services={content.services} />
        <NailoraServiceCatalog services={content.services} />
        <NailoraClosing closing={content.closing} />
      </main>
      <NailoraFooter
        business={content.business}
        navigation={navigation}
        footer={content.footer}
      />
    </div>
  );
}
