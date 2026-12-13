import Image from "next/image";
import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraAction } from "../action";
import styles from "../site.module.css";

export function NailoraClosing({
  closing,
}: Pick<PublicSiteContent, "closing">) {
  return (
    <section
      aria-labelledby="closing-title"
      className={`${styles.container} ${styles.closing}`}
    >
      <div className={styles.closingPanel} data-entrance="section">
        <Image
          src={closing.image.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 960px) calc(100vw - 48px), 912px"
          className={`${styles.photo} ${styles.closingImage}`}
          style={{ objectPosition: closing.image.objectPosition }}
        />
        <div className={styles.closingContent}>
          <h2
            data-entrance-part="title"
            id="closing-title"
            className={styles.sectionTitle}
          >
            {closing.title} <em>{closing.emphasis}</em>
          </h2>
          <p data-entrance-part="description">{closing.description}</p>
          <NailoraAction action={closing.action} variant="inverse" />
        </div>
      </div>
    </section>
  );
}
