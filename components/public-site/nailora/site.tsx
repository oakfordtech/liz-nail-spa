import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import type { PublicSiteContent } from "@/lib/public-site/types";
import {
  resolveNailoraBranding,
  type NailoraPalette,
} from "@/lib/public-site/nailora-palette";
import { NailoraMotion } from "./motion";
import { NailoraHeader } from "./header";
import { NailoraFooter } from "./footer";
import { NailoraWhatsAppButton } from "./whatsapp-button";
import { NailoraAbout } from "./sections/about";
import { NailoraClosing } from "./sections/closing";
import { NailoraGallery } from "./sections/gallery";
import { NailoraHero } from "./sections/hero";
import { NailoraTestimonials } from "./sections/testimonials";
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
  page = "home",
  homeHref = "/",
}: {
  content: PublicSiteContent;
  palette?: NailoraPalette;
  page?: "home" | "services";
  homeHref?: string;
}) {
  const t = useTranslations("PublicSitePlatform");
  const navigation = {
    ...content.navigation,
    homeHref: page === "services" ? `${homeHref}#home` : "#home",
    items: content.navigation.items
      .filter(
        (item) =>
          item.href !== "#services" || content.services.categories.length > 0,
      )
      .map((item) => {
        if (page !== "services" || !item.href.startsWith("#")) return item;
        if (item.href === "#services")
          return { ...item, href: "#catalog-title" };
        if (item.href === "#visit") return item;
        return { ...item, href: `${homeHref}${item.href}` };
      }),
  };
  const style = Object.fromEntries(
    Object.entries(palette).map(([role, color]) => [
      `--nailora-${role}`,
      color,
    ]),
  ) as CSSProperties;
  return (
    <NailoraMotion
      style={style}
      buttonFillTransition={
        palette["on-button"] === palette["on-button-hover"]
          ? "smooth"
          : "instant"
      }
      className={`${styles.site} ${displayFont.variable} ${bodyFont.variable}`}
    >
      <a className={styles.skipLink} href="#main-content">
        {t("skipLink")}
      </a>
      <NailoraHeader business={content.business} navigation={navigation} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        {page === "services" ? (
          <div className={styles.servicesPage}>
            <div className={styles.container}>
              <a className={styles.backLink} href={`${homeHref}#services`}>
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15.5 9h-13M7 4.5 2.5 9 7 13.5" />
                </svg>
                {t("backToHome")}
              </a>
            </div>
            <NailoraServiceCatalog services={content.services} />
          </div>
        ) : (
          <>
            <NailoraHero hero={content.hero}>
              <NailoraGallery gallery={content.gallery} />
            </NailoraHero>
            <NailoraAbout about={content.about} />
            <NailoraServiceCategories services={content.services} />
            <NailoraTestimonials testimonials={content.testimonials} />
          </>
        )}
        <NailoraClosing closing={content.closing} />
      </main>
      {content.business.whatsappHref ? (
        <NailoraWhatsAppButton
          href={content.business.whatsappHref}
          label={t("whatsappBusiness", { name: content.business.name })}
        />
      ) : null}
      <NailoraFooter
        business={content.business}
        navigation={navigation}
        footer={content.footer}
      />
    </NailoraMotion>
  );
}
