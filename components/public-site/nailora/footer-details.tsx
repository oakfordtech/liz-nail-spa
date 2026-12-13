import { ArrowUpRight } from "lucide-react";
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
          <address>
            <a
              className={styles.footerAddressLink}
              href={footer.action.href}
              aria-label={`${footer.action.label}: ${business.address}`}
              target="_blank"
              rel="noreferrer"
            >
              {business.address} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </address>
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
