import { useTranslations } from "next-intl";
import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "../site.module.css";
import { NailoraAction } from "../action";

type ServicesProps = Pick<PublicSiteContent, "services">;

export function NailoraServiceCategories({ services }: ServicesProps) {
  const t = useTranslations("PublicSitePlatform");
  if (services.categories.length === 0) return null;

  return (
    <section
      id="services"
      data-entrance="section"
      aria-labelledby="services-title"
      className={`${styles.container} ${styles.services}`}
    >
      <div className={styles.servicesLayout}>
        <div className={styles.servicesIntroduction}>
          <div className={styles.servicesHeading}>
            <h2
              data-entrance-part="title"
              id="services-title"
              className={styles.sectionTitle}
            >
              {services.title} <em>{services.emphasis}</em>
            </h2>
          </div>
          <div className={styles.servicesAction}>
            <NailoraAction action={services.pageAction} />
          </div>
        </div>
        <nav
          className={styles.categoryNavigation}
          aria-label={services.categoryNavigationLabel}
        >
          <div className={styles.servicesDecorations} aria-hidden="true">
            <span
              className={styles.servicesHeart}
              data-entrance-part="ornament"
            />
            <span
              className={styles.servicesStar}
              data-entrance-part="ornament"
            />
            <span
              className={styles.servicesSpark}
              data-entrance-part="ornament"
            />
          </div>
          <ul className={styles.categoryList}>
            {services.categories.map((category) => (
              <li key={category.id}>
                <a
                  href={`${services.pageAction.href}#catalog-${category.id}`}
                  aria-labelledby={`category-${category.id}-title`}
                  aria-describedby={`category-${category.id}-count`}
                  className={`${styles.serviceItem} ${styles.categoryRow}`}
                >
                  <div className={styles.serviceDetails}>
                    <h3 id={`category-${category.id}-title`}>
                      {category.name}
                    </h3>
                    <span className={styles.categoryCount}>
                      <span
                        id={`category-${category.id}-count`}
                        className={styles.categoryCountLabel}
                      >
                        {t("serviceCount", { count: category.items.length })}
                      </span>
                      <span
                        className={styles.categoryViewAll}
                        aria-hidden="true"
                      >
                        {t("viewAll")}
                      </span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

const categoryIcons: Record<string, string> = {
  manicure: "manicura",
  pedicure: "pedicura",
  packs: "packs",
  extensions: "esculpido",
  men: "hombres",
  extras: "extras",
};

export function NailoraServiceCatalog({ services }: ServicesProps) {
  if (services.categories.length === 0) return null;

  return (
    <section aria-labelledby="catalog-title" className={styles.catalog}>
      <div
        className={`${styles.container} ${styles.catalogHeading}`}
        data-entrance="heading"
      >
        <h1
          data-entrance-part="title"
          id="catalog-title"
          tabIndex={-1}
          className={styles.sectionTitle}
        >
          {services.catalogTitle} <em>{services.catalogEmphasis}</em>
        </h1>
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
                {services.catalogAction.label}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className={`${styles.container} ${styles.catalogGroups}`}>
        {services.categories.map((category) => (
          <section
            key={category.id}
            id={`catalog-${category.id}`}
            aria-labelledby={`catalog-${category.id}-title`}
            className={styles.catalogGroup}
            data-entrance="block"
            tabIndex={-1}
          >
            <h2
              id={`catalog-${category.id}-title`}
              className={styles.categoryTitle}
            >
              {categoryIcons[category.id] && (
                <span
                  aria-hidden="true"
                  className={styles.categoryIcon}
                  style={{
                    maskImage: `url(/templates/nailora/decorations/${categoryIcons[category.id]}.svg)`,
                  }}
                />
              )}
              {category.name}
            </h2>
            <ul className={styles.serviceList}>
              {category.items.map((service) => (
                <li key={service.id} className={styles.serviceItem}>
                  <div className={styles.serviceDetails}>
                    <h3>{service.name}</h3>
                  </div>
                  {service.price ? (
                    <span className={styles.serviceEnd}>
                      <span className={styles.servicePrice}>
                        {service.price}
                      </span>
                    </span>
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
