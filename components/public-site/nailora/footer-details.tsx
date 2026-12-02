import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "./site.module.css";

export function NailoraFooterDetails({
  business,
  footer,
}: Pick<PublicSiteContent, "business" | "footer">) {
  if (!business.address && !business.openingHours) return null;

  return (
    <div className={styles.footerGrid}>
      {business.address ? (
        <div className={styles.footerDetail}>
          <h2>{footer.addressLabel}</h2>
          <address>{business.address}</address>
        </div>
      ) : null}
      {business.openingHours ? (
        <div className={styles.footerDetail}>
          <h2>{footer.hoursLabel}</h2>
          <p>{business.openingHours}</p>
        </div>
      ) : null}
    </div>
  );
}
