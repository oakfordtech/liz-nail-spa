import { ArrowDown } from "lucide-react";
import Image from "next/image";
import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "../site.module.css";

type ServicesProps = Pick<PublicSiteContent, "services">;

export function NailoraServiceCategories({ services }: ServicesProps) {
  if (services.categories.length === 0) return null;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={styles.services}
    >
      <div className={styles.container}>
        <div className={styles.servicesHeading}>
          <h2 id="services-title" className={styles.sectionTitle}>
            {services.title}
            <em>{services.emphasis}</em>
          </h2>
          <p>{services.description}</p>
        </div>
      </div>
      <nav aria-label={services.categoryNavigationLabel}>
        <ul className={styles.categories}>
          {services.categories.map((category) => (
            <li key={category.id}>
              <a
                href={`#catalog-${category.id}`}
                aria-labelledby={`category-${category.id}-title`}
                className={`${styles.categoryCard} ${category.image ? styles.categoryPhotoCard : ""}`}
              >
                {category.image ? (
                  <Image
                    src={category.image.src}
                    alt={category.image.alt}
                    fill
                    sizes={
                      services.categories.length === 1
                        ? "100vw"
                        : "(max-width: 1023px) 100vw, 65vw"
                    }
                    className={styles.photo}
                  />
                ) : null}
                {category.description ? (
                  <p className={styles.categoryDescription}>
                    {category.description}
                  </p>
                ) : null}
                <div className={styles.categoryBottom}>
                  <h3 id={`category-${category.id}-title`}>{category.name}</h3>
                  <span className={styles.categoryMeta}>
                    <span>{category.countLabel}</span>
                    <ArrowDown size={17} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export function NailoraServiceCatalog({ services }: ServicesProps) {
  if (services.categories.length === 0) return null;

  return (
    <section
      aria-labelledby="catalog-title"
      className={`${styles.container} ${styles.catalog}`}
    >
      <div className={styles.catalogHeading}>
        <h2 id="catalog-title" className={styles.sectionTitle}>
          {services.catalogTitle}
          <em>{services.catalogEmphasis}</em>
        </h2>
      </div>
      <div className={styles.catalogGroups}>
        {services.categories.map((category) => (
          <section
            key={category.id}
            id={`catalog-${category.id}`}
            aria-labelledby={`catalog-${category.id}-title`}
            className={styles.catalogGroup}
            tabIndex={-1}
          >
            <h3
              id={`catalog-${category.id}-title`}
              className={styles.categoryTitle}
            >
              {category.name}
            </h3>
            <ul className={styles.serviceList}>
              {category.items.map((service) => (
                <li key={service.id} className={styles.serviceItem}>
                  <div className={styles.serviceDetails}>
                    <h4>{service.name}</h4>
                    <p>{service.description}</p>
                  </div>
                  {service.price ? (
                    <span className={styles.servicePrice}>{service.price}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
