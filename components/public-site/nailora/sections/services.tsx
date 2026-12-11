import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "../site.module.css";
import { NailoraServiceHeading } from "../service-heading";
import { NailoraActionLabel } from "../action";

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
        <div className={styles.servicesHeading} data-entrance="heading">
          <NailoraServiceHeading>
            <h2
              data-entrance-part="title"
              id="services-title"
              className={styles.sectionTitle}
            >
              {services.title}
              <em>{services.emphasis}</em>
            </h2>
          </NailoraServiceHeading>
          <p data-entrance-part="description">{services.description}</p>
        </div>
      </div>
      <nav aria-label={services.categoryNavigationLabel}>
        <ul className={styles.categories}>
          {services.categories.map((category, index) => (
            <li
              key={category.id}
              data-entrance="category"
              style={
                {
                  "--entry-order": Math.min(index, 2),
                } as CSSProperties
              }
            >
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
      <div className={styles.catalogHeading} data-entrance="heading">
        <h2
          data-entrance-part="title"
          id="catalog-title"
          className={styles.sectionTitle}
        >
          {services.catalogTitle}
          <em>{services.catalogEmphasis}</em>
        </h2>
        {services.catalogDescription || services.catalogAction ? (
          <div className={styles.catalogIntroduction}>
            {services.catalogDescription ? (
              <p data-entrance-part="description">
                {services.catalogDescription}
              </p>
            ) : null}
            {services.catalogAction ? (
              <a
                className={`${styles.secondaryAction} ${styles.catalogAction}`}
                href={services.catalogAction.href}
              >
                <NailoraActionLabel label={services.catalogAction.label} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className={styles.catalogGroups}>
        {services.categories.map((category) => (
          <section
            key={category.id}
            id={`catalog-${category.id}`}
            aria-labelledby={`catalog-${category.id}-title`}
            className={styles.catalogGroup}
            data-entrance="block"
            tabIndex={-1}
          >
            <h3
              id={`catalog-${category.id}-title`}
              className={styles.categoryTitle}
            >
              {category.name}
            </h3>
            <ul className={styles.serviceList}>
              {category.items.map((service) => {
                const preview = service.image ?? category.image;
                return (
                  <li key={service.id} className={styles.serviceItem}>
                    <div className={styles.serviceDetails}>
                      <h4>{service.name}</h4>
                    </div>
                    {service.price || preview ? (
                      <span className={styles.serviceEnd}>
                        {service.price ? (
                          <span className={styles.servicePrice}>
                            {service.price}
                          </span>
                        ) : null}
                        {preview ? (
                          <span
                            className={styles.servicePreview}
                            aria-hidden="true"
                          >
                            <Image
                              src={preview.src}
                              alt=""
                              fill
                              sizes="104px"
                              className={styles.photo}
                            />
                          </span>
                        ) : null}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
