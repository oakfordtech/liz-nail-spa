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
    openingHours?: string;
    location?: string;
    address?: string;
    mapHref?: string;
  };
  navigation: {
    label: string;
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
    title: string;
    emphasis: string;
    paragraphs: readonly string[];
    image: { src: string; alt: string; objectPosition?: string };
  };
  services: {
    title: string;
    emphasis: string;
    description: string;
    categoryNavigationLabel: string;
    catalogTitle: string;
    catalogEmphasis: string;
    categories: readonly {
      id: string;
      name: string;
      countLabel: string;
      description?: string;
      image?: { src: string; alt: string };
      items: readonly {
        id: string;
        name: string;
        description: string;
        price?: string;
      }[];
    }[];
  };
  gallery: {
    title: string;
    emphasis: string;
    images: readonly { src: string; alt: string }[];
  };
  closing: {
    title: string;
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
