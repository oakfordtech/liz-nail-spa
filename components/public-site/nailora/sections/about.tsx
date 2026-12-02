import Image from "next/image";
import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "../site.module.css";

export function NailoraAbout({ about }: Pick<PublicSiteContent, "about">) {
  return (
    <section id="about" aria-labelledby="about-title" className={styles.about}>
      <div className={styles.aboutLayout}>
        <div className={styles.aboutContent}>
          <h2 id="about-title" className={styles.sectionTitle}>
            {about.title}
            <em>{about.emphasis}</em>
          </h2>
          <div className={styles.aboutCopy}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <figure className={styles.aboutFigure}>
          <div className={styles.aboutImage}>
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className={styles.photo}
              style={{ objectPosition: about.image.objectPosition }}
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
