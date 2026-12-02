import type { ReactNode } from "react";
import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraSecondaryAction } from "../secondary-action";
import styles from "../site.module.css";

export function NailoraHero({
  hero,
  children,
}: Pick<PublicSiteContent, "hero"> & { children: ReactNode }) {
  return (
    <section
      id="home"
      aria-labelledby="site-title"
      className={`${styles.container} ${styles.hero}`}
    >
      <div className={styles.heroContent}>
        <h1 id="site-title" className={styles.title}>
          {hero.title}
          <em>{hero.emphasis}</em>
        </h1>
        <div className={styles.heroIntroduction}>
          <p>{hero.description}</p>
          <NailoraSecondaryAction action={hero.action} />
        </div>
      </div>
      {children}
    </section>
  );
}
