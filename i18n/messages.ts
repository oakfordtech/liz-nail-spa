import esSite from "@/messages/es/public-site.json";
import esGallery from "@/messages/es/public-site-gallery.json";
import esPlatform from "@/messages/es/public-site-platform.json";
import enSite from "@/messages/en/public-site.json";
import enGallery from "@/messages/en/public-site-gallery.json";
import enPlatform from "@/messages/en/public-site-platform.json";

export type Locale = "es" | "en";

export const messages = {
  es: { ...esSite, ...esGallery, ...esPlatform },
  en: { ...enSite, ...enGallery, ...enPlatform },
};
