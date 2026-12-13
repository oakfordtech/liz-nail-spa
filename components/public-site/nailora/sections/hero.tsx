import type { ReactNode } from "react";
import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraAction } from "../action";
import styles from "../site.module.css";

export function NailoraHero({
  hero,
  children,
}: Pick<PublicSiteContent, "hero"> & { children: ReactNode }) {
  return (
    <section
      id="home"
      data-entrance="hero"
      aria-labelledby="site-title"
      className={`${styles.container} ${styles.hero}`}
    >
      <div className={styles.heroContent}>
        <h1 data-entrance-part="title" id="site-title" className={styles.title}>
          {hero.title} <em>{hero.emphasis}</em>
        </h1>
        <div className={styles.heroIntroduction}>
          <p data-entrance-part="description">{hero.description}</p>
          <div className={styles.heroActions}>
            <NailoraAction action={hero.action} variant="primary" />
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
