import "server-only";
import { getFormatter, getTranslations } from "next-intl/server";
import { sitePaths } from "../routes";
import type { PublicSiteContent } from "../types";
import { servicePrices } from "./liz-tascon-services";

export async function getLizTasconFixture(
  servicesHref = sitePaths.services.es,
): Promise<PublicSiteContent> {
  const [t, format] = await Promise.all([
    getTranslations("PublicSite"),
    getFormatter(),
  ]);
  const price = (amount: number) =>
    format.number(amount, { style: "currency", currency: "EUR" });
  const name = t("business.name");
  const descriptor = t("business.descriptor");
  const streetAddress = t("business.streetAddress");
  const addressLocality = t("business.addressLocality");
  const address = t("business.address", { streetAddress, addressLocality });
  const hours = { opens: "09:30", closes: "20:30" };
  const whatsappNumber = "34627273118";
  const whatsappHref = `https://wa.me/${whatsappNumber}`;
  const telephone = `+${whatsappNumber}`;
  const instagramHref = "https://www.instagram.com/liztascon.nailspa/";
  const tiktokHref = "https://www.tiktok.com/@liztascon.nailspa";
  const mapHref = "https://maps.app.goo.gl/5A4HwLXssRYRzcdH7";
  // Manual Google profile snapshot (2026-12-11), not a live integration.
  const googleRating = 5;
  // Keep the nail work in focus as carousel frames change aspect ratio.
  const images = {
    nudeWaves: {
      src: "/businesses/liz-tascon/manicura-nude-ondas-blancas.webp",
      alt: t("gallery.images.nudeWaves"),
      objectPosition: "55% 55%",
    },
    nudeBurgundy: {
      src: "/businesses/liz-tascon/manicura-nude-burdeos.webp",
      alt: t("gallery.images.nudeBurgundy"),
      objectPosition: "50% 55%",
    },
    red: {
      src: "/businesses/liz-tascon/manicura-roja-pedreria.webp",
      alt: t("gallery.images.red"),
      objectPosition: "55% 50%",
    },
    aqua: {
      src: "/businesses/liz-tascon/manicura-aqua-remolinos.webp",
      alt: t("gallery.images.aqua"),
      objectPosition: "45% 55%",
    },
    starfish: {
      src: "/businesses/liz-tascon/manicura-estrella-mar.webp",
      alt: t("gallery.images.starfish"),
      objectPosition: "60% 55%",
    },
    silverTips: {
      src: "/businesses/liz-tascon/manicura-nude-puntas-plateadas.webp",
      alt: t("gallery.images.silverTips"),
      objectPosition: "65% 50%",
    },
    frenchPedicure: {
      src: "/businesses/liz-tascon/pedicura-francesa.webp",
      alt: t("gallery.images.frenchPedicure"),
      objectPosition: "60% 65%",
    },
    mintPedicure: {
      src: "/businesses/liz-tascon/pedicura-verde-menta.webp",
      alt: t("gallery.images.mintPedicure"),
      objectPosition: "50% 50%",
    },
  };
  const categories = Object.entries(servicePrices).map(([category, items]) => ({
    id: category,
    name: t(`services.categories.${category}.name`),
    items: Object.entries(items).map(([key, amount]) => ({
      id: `${category}-${key}`,
      name: t(`services.categories.${category}.items.${key}`),
      price: amount === null ? t("services.variablePrice") : price(amount),
    })),
  }));

  return {
    structuredData: {
      "@context": "https://schema.org",
      "@type": "NailSalon",
      name: `${name} ${descriptor}`,
      description: t("footer.description"),
      address: {
        "@type": "PostalAddress",
        streetAddress,
        addressLocality,
        addressCountry: "ES",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          ...hours,
        },
      ],
      telephone,
      sameAs: [instagramHref, tiktokHref],
      hasMap: mapHref,
    },
    business: {
      name,
      descriptor,
      telephone,
      whatsappHref,
      logo: {
        src: "/businesses/liz-tascon/logo-combinado.svg",
        width: 418.2,
        height: 94,
        displayWidth: 192,
        mobileDisplayWidth: 160,
        footer: {
          src: "/businesses/liz-tascon/logo-combinado-amplio.svg",
          width: 486,
          height: 94,
          displayWidth: 160,
          mobileDisplayWidth: 144,
        },
      },
      openingHours: t("business.openingHours", hours),
      location: t("business.location"),
      address,
      mapHref,
    },
    navigation: {
      label: t("navigation.label"),
      action: {
        label: t("navigation.action"),
        href: whatsappHref,
      },
      openMenu: t("navigation.openMenu"),
      closeMenu: t("navigation.closeMenu"),
      items: [
        { label: t("navigation.home"), href: "#home" },
        { label: t("navigation.about"), href: "#about" },
        { label: t("navigation.services"), href: "#services" },
        { label: t("navigation.visit"), href: "#visit" },
      ],
    },
    hero: {
      title: t("hero.title"),
      emphasis: t("hero.emphasis"),
      description: t("hero.description"),
      action: {
        label: t("hero.action"),
        href: whatsappHref,
      },
    },
    about: {
      eyebrow: t("about.eyebrow"),
      title: t("about.title"),
      emphasis: t("about.emphasis"),
      paragraphs: t("about.introduction").split("\n"),
      highlights: [
        {
          value: addressLocality,
          label: t("about.highlights.location"),
          icon: "location",
        },
        {
          value: `+${format.number(10)}`,
          label: t("about.highlights.experience"),
          icon: "experience",
        },
        {
          value: format.number(googleRating, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          label: t("about.highlights.rating"),
          icon: "rating",
        },
      ],
      image: {
        src: "/businesses/liz-tascon/salon.webp",
        alt: t("about.image.alt"),
        objectPosition: "center top",
      },
    },
    services: {
      title: t("services.title"),
      emphasis: t("services.emphasis"),
      pageAction: { label: t("services.allServices"), href: servicesHref },
      categoryNavigationLabel: t("services.categoryNavigationLabel"),
      catalogTitle: t("services.catalogTitle"),
      catalogEmphasis: t("services.catalogEmphasis"),
      catalogDescription: t("services.catalogDescription"),
      catalogAction: {
        label: t("navigation.action"),
        href: whatsappHref,
      },
      categories,
    },
    gallery: {
      title: t("gallery.title"),
      emphasis: t("gallery.emphasis"),
      images: [
        images.nudeWaves,
        images.nudeBurgundy,
        images.red,
        images.frenchPedicure,
        images.aqua,
        images.starfish,
        images.silverTips,
        images.mintPedicure,
      ],
    },
    testimonials: {
      title: t("testimonials.title"),
      emphasis: t("testimonials.emphasis"),
      // Keep the adapted reviews in Spanish in both site languages.
      quoteLanguage: "es",
      action: {
        label: t("testimonials.action"),
        href: "https://www.google.com/search?kgmid=/g/11_0bds21x&q=Liz+Tascon+Nail+Spa#lrd=0x12a4a382920cf39d:0x91965ebd35e900eb,1,,,,",
      },
      // Column-major order matches the reference. Images can be replaced independently.
      items: [
        {
          id: "complete-manicure",
          quote: t("testimonials.items.complete.quote"),
          service: t("testimonials.items.complete.service"),
          image: {
            src: "/businesses/liz-tascon/esculpido-stiletto-blanco-burdeos-dorado.webp",
            alt: t("testimonials.items.complete.imageAlt"),
            objectPosition: "center 45%",
          },
        },
        {
          id: "manicure-pedicure",
          quote: t("testimonials.items.care.quote"),
          service: t("testimonials.items.care.service"),
          image: {
            src: "/businesses/liz-tascon/manicura-hombre-natural.webp",
            alt: t("testimonials.items.care.imageAlt"),
            objectPosition: "center",
          },
        },
        {
          id: "semipermanent",
          quote: t("testimonials.items.semipermanent.quote"),
          service: t("testimonials.items.semipermanent.service"),
          image: {
            src: "/businesses/liz-tascon/pack-manos-pies-francesa-roja.webp",
            alt: t("testimonials.items.semipermanent.imageAlt"),
            objectPosition: "center 65%",
          },
        },
        {
          id: "nail-care",
          quote: t("testimonials.items.result.quote"),
          service: t("testimonials.items.result.service"),
          image: {
            src: "/businesses/liz-tascon/esculpido-blanco-plata-corazones.webp",
            alt: t("testimonials.items.result.imageAlt"),
          },
        },
      ],
    },
    closing: {
      title: t("closing.title"),
      emphasis: t("closing.emphasis"),
      description: t("closing.description"),
      image: {
        src: "/businesses/liz-tascon/manicura-burdeos-libro-cita.webp",
        objectPosition: "center",
      },
      action: {
        label: t("closing.action"),
        href: whatsappHref,
      },
    },
    footer: {
      description: t("footer.description"),
      action: { label: t("footer.action"), href: mapHref },
      addressLabel: t("footer.addressLabel"),
      hoursLabel: t("footer.hoursLabel"),
      menuLabel: t("footer.menuLabel"),
      socialLabel: t("footer.socialLabel"),
      socialLinks: [
        {
          label: t("footer.social.whatsapp"),
          href: whatsappHref,
        },
        {
          label: t("footer.social.instagram"),
          href: instagramHref,
        },
        {
          label: t("footer.social.tiktok"),
          href: tiktokHref,
        },
      ],
      copyright: t("footer.copyright", { year: new Date().getFullYear() }),
    },
  };
}
