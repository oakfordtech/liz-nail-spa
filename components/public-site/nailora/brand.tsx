import type { CSSProperties } from "react";
import type {
  PublicSiteContent,
  PublicSiteLogo,
} from "@/lib/public-site/types";
import styles from "./site.module.css";

export function NailoraBrand({
  business,
  id,
  href = "#home",
  logo = business.logo,
}: Pick<PublicSiteContent, "business"> & {
  id?: string;
  href?: string;
  logo?: PublicSiteLogo;
}) {
  return (
    <a
      id={id}
      className={styles.brand}
      href={href}
      aria-label={logo ? `${business.name} ${business.descriptor}` : undefined}
    >
      {logo ? (
        <span
          aria-hidden="true"
          className={styles.brandLogo}
          style={
            {
              maskImage: `url("${logo.src}")`,
              aspectRatio: `${logo.width} / ${logo.height}`,
              width: logo.displayWidth,
              "--nailora-logo-mobile-width": logo.mobileDisplayWidth
                ? `${logo.mobileDisplayWidth}px`
                : undefined,
            } as CSSProperties
          }
        />
      ) : (
        <>
          <span className={styles.brandName}>{business.name}</span>
          <span className={styles.brandDescriptor}>{business.descriptor}</span>
        </>
      )}
    </a>
  );
}
