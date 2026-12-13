import Image from "next/image";
import { Star, MessagesSquare, MapPin, BadgeCheck } from "lucide-react";
import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "../site.module.css";

const highlightIcons = {
  rating: Star,
  reviews: MessagesSquare,
  location: MapPin,
  experience: BadgeCheck,
};

export function NailoraAbout({ about }: Pick<PublicSiteContent, "about">) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={`${styles.container} ${styles.about}`}
    >
      <div className={styles.aboutLayout} data-entrance="section">
        <div className={styles.aboutContent}>
          <p className={styles.aboutEyebrow}>{about.eyebrow}</p>
          <h2
            data-entrance-part="title"
            id="about-title"
            className={styles.sectionTitle}
          >
            {about.title} <em>{about.emphasis}</em>
          </h2>
          <div className={styles.aboutCopy}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {about.highlights.length > 0 ? (
            <ul className={styles.aboutHighlights}>
              {about.highlights.map((highlight) => {
                const Icon = highlightIcons[highlight.icon];
                return (
                  <li
                    key={highlight.label}
                    className={styles.aboutHighlight}
                    data-highlight={highlight.icon}
                  >
                    <div className={styles.aboutHighlightContent}>
                      <span className={styles.aboutHighlightValue}>
                        <Icon size={24} aria-hidden="true" />
                        <span>{highlight.value}</span>
                      </span>
                      <span className={styles.aboutHighlightLabel}>
                        {highlight.label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
        <figure className={styles.aboutFigure}>
          <div className={styles.aboutImage}>
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 960px) calc(100vw - 48px), 912px"
              className={styles.photo}
              style={{ objectPosition: about.image.objectPosition }}
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
