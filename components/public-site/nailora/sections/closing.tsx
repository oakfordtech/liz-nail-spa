import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraSecondaryAction } from "../secondary-action";
import styles from "../site.module.css";

export function NailoraClosing({
  closing,
}: Pick<PublicSiteContent, "closing">) {
  return (
    <section aria-labelledby="closing-title" className={styles.closing}>
      <div className={`${styles.container} ${styles.closingContent}`}>
        <h2 id="closing-title" className={styles.sectionTitle}>
          {closing.title}
        </h2>
        <p>{closing.description}</p>
        <NailoraSecondaryAction action={closing.action} />
      </div>
    </section>
  );
}
