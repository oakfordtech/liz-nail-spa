import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraGalleryCarousel } from "./gallery-carousel";
import styles from "../site.module.css";

export function NailoraGallery({
  gallery,
}: Pick<PublicSiteContent, "gallery">) {
  if (gallery.images.length === 0) return null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className={styles.gallery}
    >
      <h2 id="gallery-title" className="sr-only">
        {gallery.title} {gallery.emphasis}
      </h2>
      <NailoraGalleryCarousel images={gallery.images} />
    </section>
  );
}
