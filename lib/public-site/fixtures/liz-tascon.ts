import "server-only";
import { getFormatter, getTranslations } from "next-intl/server";
import type { PublicSiteContent } from "../types";

export async function getLizTasconFixture(): Promise<PublicSiteContent> {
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
  const whatsappNumber = "34672418216";
  const telephone = `+${whatsappNumber}`;
  const instagramHref = "https://www.instagram.com/liztascon.nailspa/";
  const mapHref = "https://maps.app.goo.gl/5A4HwLXssRYRzcdH7";
  // Manual Google profile snapshot (2026-12-11), not a live integration.
  const googleReviews = {
    rating: 5,
    count: 12,
    href: "https://share.google/3A2VN40IRvYGek5Vy",
  };
  const images = {
    nudeWaves: {
      src: "/businesses/liz-tascon/manicura-nude-ondas-blancas.webp",
      alt: t("gallery.images.nudeWaves"),
    },
    nudeBurgundy: {
      src: "/businesses/liz-tascon/manicura-nude-burdeos.webp",
      alt: t("gallery.images.nudeBurgundy"),
    },
    red: {
      src: "/businesses/liz-tascon/manicura-roja-pedreria.webp",
      alt: t("gallery.images.red"),
    },
    packs: {
      src: "/businesses/liz-tascon/pack-manicura-pedicura-francesa.webp",
      alt: t("services.categories.packs.imageAlt"),
    },
    aqua: {
      src: "/businesses/liz-tascon/manicura-aqua-remolinos.webp",
      alt: t("gallery.images.aqua"),
    },
    starfish: {
      src: "/businesses/liz-tascon/manicura-estrella-mar.webp",
      alt: t("gallery.images.starfish"),
    },
    silverTips: {
      src: "/businesses/liz-tascon/manicura-nude-puntas-plateadas.webp",
      alt: t("gallery.images.silverTips"),
    },
    frenchPedicure: {
      src: "/businesses/liz-tascon/pedicura-francesa.webp",
      alt: t("gallery.images.frenchPedicure"),
    },
    mintPedicure: {
      src: "/businesses/liz-tascon/pedicura-verde-menta.webp",
      alt: t("gallery.images.mintPedicure"),
    },
  };
  const categories = [
    {
      id: "manicure",
      name: t("services.categories.manicure.name"),
      description: t("services.categories.manicure.description"),
      image: images.silverTips,
      items: [
        {
          id: "traditional-manicure",
          name: t("services.categories.manicure.traditional.name"),
          description: t(
            "services.categories.manicure.traditional.description",
          ),
          price: price(19),
        },
        {
          id: "semipermanent-manicure",
          name: t("services.categories.manicure.semipermanent.name"),
          description: t(
            "services.categories.manicure.semipermanent.description",
          ),
          price: price(26.99),
        },
        {
          id: "strengthening-manicure",
          name: t("services.categories.manicure.strengthening.name"),
          description: t(
            "services.categories.manicure.strengthening.description",
          ),
          price: price(38),
        },
        {
          id: "acrylic-extensions-medium",
          name: t("services.categories.manicure.extensions.name"),
          description: t("services.categories.manicure.extensions.description"),
          price: price(60),
        },
      ],
    },
    {
      id: "pedicure",
      name: t("services.categories.pedicure.name"),
      description: t("services.categories.pedicure.description"),
      image: images.frenchPedicure,
      items: [
        {
          id: "express-traditional-pedicure",
          name: t("services.categories.pedicure.expressTraditional.name"),
          description: t(
            "services.categories.pedicure.expressTraditional.description",
          ),
          price: price(16),
        },
        {
          id: "traditional-pedicure",
          name: t("services.categories.pedicure.traditional.name"),
          description: t(
            "services.categories.pedicure.traditional.description",
          ),
          price: price(25),
        },
        {
          id: "express-semipermanent-pedicure",
          name: t("services.categories.pedicure.expressSemipermanent.name"),
          description: t(
            "services.categories.pedicure.expressSemipermanent.description",
          ),
          price: price(20.99),
        },
        {
          id: "semipermanent-pedicure",
          name: t("services.categories.pedicure.semipermanent.name"),
          description: t(
            "services.categories.pedicure.semipermanent.description",
          ),
          price: price(39),
        },
      ],
    },
    {
      id: "packs",
      name: t("services.categories.packs.name"),
      description: t("services.categories.packs.description"),
      image: images.packs,
      items: [
        {
          id: "full-traditional-hands-feet",
          name: t("services.categories.packs.traditional.name"),
          description: t("services.categories.packs.traditional.description"),
          price: price(50),
        },
        {
          id: "full-semipermanent-hands-feet",
          name: t("services.categories.packs.semipermanent.name"),
          description: t("services.categories.packs.semipermanent.description"),
          price: price(65),
        },
        {
          id: "new-nails-semipermanent-pedicure",
          name: t("services.categories.packs.extensions.name"),
          description: t("services.categories.packs.extensions.description"),
          price: price(100),
        },
        {
          id: "refill-semipermanent-pedicure",
          name: t("services.categories.packs.refill.name"),
          description: t("services.categories.packs.refill.description"),
          price: price(68),
        },
      ],
    },
  ];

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
      sameAs: [instagramHref],
      hasMap: mapHref,
    },
    business: {
      name,
      descriptor,
      telephone,
      logo: {
        src: "/businesses/liz-tascon/logo-combinado.svg",
        width: 418.2,
        height: 94,
        displayWidth: 192,
        mobileDisplayWidth: 160,
        footer: {
          src: "/businesses/liz-tascon/logo-nombre.svg",
          width: 343,
          height: 87,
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
        href: `https://wa.me/${whatsappNumber}`,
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
      action: { label: t("hero.action"), href: "#services" },
    },
    about: {
      eyebrow: t("about.eyebrow"),
      title: t("about.title"),
      emphasis: t("about.emphasis"),
      paragraphs: [t("about.introduction")],
      highlights: [
        {
          value: format.number(googleReviews.rating, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
          label: t("about.highlights.rating"),
          icon: "rating",
          href: googleReviews.href,
        },
        {
          value: format.number(googleReviews.count),
          label: t("about.highlights.reviews"),
          icon: "reviews",
          href: googleReviews.href,
        },
        {
          value: addressLocality,
          label: t("about.highlights.location"),
          icon: "location",
          href: googleReviews.href,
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
      description: t("services.description"),
      categoryNavigationLabel: t("services.categoryNavigationLabel"),
      catalogTitle: t("services.catalogTitle"),
      catalogEmphasis: t("services.catalogEmphasis"),
      catalogDescription: t("services.catalogDescription"),
      catalogAction: {
        label: t("navigation.action"),
        href: `https://wa.me/${whatsappNumber}`,
      },
      categories: categories.map((category) => ({
        ...category,
        countLabel: t("services.count", { count: category.items.length }),
      })),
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
        href: `https://wa.me/${whatsappNumber}`,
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
          href: `https://wa.me/${whatsappNumber}`,
        },
        {
          label: t("footer.social.instagram"),
          href: instagramHref,
        },
      ],
      copyright: t("footer.copyright", { year: new Date().getFullYear() }),
    },
  };
}
