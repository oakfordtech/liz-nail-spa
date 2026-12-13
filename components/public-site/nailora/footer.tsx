import type { PublicSiteContent } from "@/lib/public-site/types";
import { OakfordCredit } from "../oakford-credit";
import { NailoraBrand } from "./brand";
import { NailoraFooterDetails } from "./footer-details";
import styles from "./site.module.css";

export function NailoraFooter({
  business,
  navigation,
  footer,
}: Pick<PublicSiteContent, "business" | "navigation" | "footer">) {
  return (
    <footer
      id="visit"
      aria-labelledby="footer-title"
      className={`${styles.container} ${styles.footerShell}`}
    >
      <div className={styles.footer}>
        <div className={styles.footerLayout}>
          <div className={styles.footerIdentity}>
            <NailoraBrand
              id="footer-title"
              href={navigation.homeHref}

              business={business}
              logo={business.logo?.footer}
            />
            <p>{footer.description}</p>
            <NailoraFooterDetails business={business} footer={footer} />
            {!business.address ? (
              <a
                className={`${styles.textAction} ${styles.footerAction}`}
                href={footer.action.href}
              >
                {footer.action.label}
              </a>
            ) : null}
          </div>
          <nav aria-labelledby="footer-menu-title">
            <h2 id="footer-menu-title">{footer.menuLabel}</h2>
            <ul className={styles.footerNavigation}>
              {navigation.items.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          {footer.socialLinks.length > 0 ? (
            <div className={styles.footerDetail}>
              <h2>{footer.socialLabel}</h2>
              <ul className={styles.footerNavigation}>
                {footer.socialLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <div className={styles.footerBottom}>
          <p>{footer.copyright}</p>
          <OakfordCredit markClassName={styles.footerMark} />
        </div>
      </div>
    </footer>
  );
}
