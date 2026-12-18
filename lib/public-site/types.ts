import type { BrandColors } from "./colors";

export type PublicSiteAction = { label: string; href: string };
export type PublicSiteLogo = {
  src: string;
  width: number;
  height: number;
  displayWidth?: number;
  mobileDisplayWidth?: number;
};

export type PublicSiteContent = {
  branding?: BrandColors;
  structuredData?: Record<string, unknown>;
  business: {
    name: string;
    descriptor: string;
    logo?: PublicSiteLogo & { footer?: PublicSiteLogo };
    telephone?: string;
    whatsappHref?: string;
    openingHours?: string;
    location?: string;
    address?: string;
    mapHref?: string;
  };
  navigation: {
    label: string;
    homeHref?: string;
    action: PublicSiteAction;
    openMenu: string;
    closeMenu: string;
    items: readonly { label: string; href: string }[];
  };
  hero: {
    title: string;
    emphasis: string;
    description: string;
    action: PublicSiteAction;
  };
  about: {
    eyebrow: string;
    title: string;
    emphasis: string;
    paragraphs: readonly string[];
    highlights: readonly {
      value: string;
      label: string;
      icon: "rating" | "reviews" | "location" | "experience";
    }[];
    image: { src: string; alt: string; objectPosition?: string };
  };
  services: {
    title: string;
    emphasis: string;
    pageAction: PublicSiteAction;
    categoryNavigationLabel: string;
    catalogTitle: string;
    catalogEmphasis: string;
    catalogDescription?: string;
    catalogAction?: PublicSiteAction;
    categories: readonly {
      id: string;
      name: string;
      items: readonly {
        id: string;
        name: string;
        price?: string;
      }[];
    }[];
  };
  gallery: {
    title: string;
    emphasis: string;
    images: readonly { src: string; alt: string; objectPosition?: string }[];
  };
  testimonials?: {
    title: string;
    emphasis: string;
    quoteLanguage: string;
    action: PublicSiteAction;
    items: readonly {
      id: string;
      quote: string;
      service: string;
      image?: { src: string; alt: string; objectPosition?: string };
    }[];
  };
  closing: {
    title: string;
    emphasis: string;
    image: { src: string; objectPosition?: string };
    description: string;
    action: PublicSiteAction;
  };
  footer: {
    description: string;
    action: PublicSiteAction;
    addressLabel: string;
    hoursLabel: string;
    menuLabel: string;
    socialLabel: string;
    socialLinks: readonly { label: string; href: string }[];
    copyright: string;
  };
};
