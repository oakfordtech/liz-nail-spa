import Image from "next/image";
import { useTranslations } from "next-intl";
import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraActionLabel } from "../action";
import styles from "../site.module.css";

export function NailoraTestimonials({
  testimonials,
}: Pick<PublicSiteContent, "testimonials">) {
  const t = useTranslations("PublicSitePlatform");
  if (!testimonials?.items.length) return null;
  const middle = Math.ceil(testimonials.items.length / 2);
  const columns = [
    testimonials.items.slice(0, middle),
    testimonials.items.slice(middle),
  ].filter((column) => column.length > 0);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className={`${styles.container} ${styles.testimonials}`}
      data-entrance="section"
    >
      <div className={styles.testimonialsHeading}>
        <div className={styles.testimonialsDecorations} aria-hidden="true">
          <span
            className={styles.testimonialsConversation}
            data-entrance-part="ornament"
          />
          <span
            className={styles.testimonialsApproval}
            data-entrance-part="ornament"
          />
          <span
            className={styles.testimonialsQuotation}
            data-entrance-part="ornament"
          />
        </div>
        <h2 id="testimonials-title" className={styles.sectionTitle}>
          {testimonials.title} <em>{testimonials.emphasis}</em>
        </h2>
      </div>
      <div className={styles.testimonialsGrid}>
        {columns.map((column) => (
          <div className={styles.testimonialsColumn} key={column[0].id}>
            {column.map((item) => (
              <article className={styles.testimonialCard} key={item.id}>
                <figure className={styles.testimonialContent}>
                  <span
                    className={styles.testimonialQuoteIcon}
                    aria-hidden="true"
                  />
                  <blockquote
                    cite={testimonials.action.href}
                    lang={testimonials.quoteLanguage}
                  >
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption>{item.service}</figcaption>
                </figure>
                {item.image ? (
                  <div className={styles.testimonialImage}>
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 991px) 40vw, 448px"
                      className={styles.photo}
                      style={{ objectPosition: item.image.objectPosition }}
                    />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.testimonialsAction}>
        <a
          className={`${styles.secondaryAction} ${styles.testimonialAction}`}
          href={testimonials.action.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("viewAllReviews")}
        >
          <NailoraActionLabel label={testimonials.action.label} />
        </a>
      </div>
    </section>
  );
}
