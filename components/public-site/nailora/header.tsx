"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock3, MapPin, Menu, X } from "lucide-react";
import type { PublicSiteContent } from "@/lib/public-site/types";
import { NailoraBrand } from "./brand";
import { NailoraActionLabel } from "./action";
import styles from "./site.module.css";

type HeaderProps = Pick<PublicSiteContent, "business" | "navigation">;

export function NailoraHeader({ business, navigation }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const site = header?.parentElement;
    if (!header || !site) return;

    const syncHeight = () => {
      site.style.setProperty(
        "--site-header-height",
        `${header.getBoundingClientRect().height}px`,
      );
    };
    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      site.style.removeProperty("--site-header-height");
    };
  }, []);
  const locationLabel = business.address ?? business.location;
  const locationText = (
    <>
      <MapPin size={13} aria-hidden="true" />
      <span className={styles.locationDetailed}>{locationLabel}</span>
      <span className={styles.locationCompact}>
        {business.location ?? locationLabel}
      </span>
    </>
  );

  return (
    <header ref={headerRef} className={styles.header}>
      {business.openingHours || locationLabel ? (
        <div className={styles.infoBar}>
          <div className={`${styles.container} ${styles.infoContent}`}>
            {business.openingHours ? (
              <span className={styles.infoItem}>
                <Clock3 size={13} aria-hidden="true" />
                <span>{business.openingHours}</span>
              </span>
            ) : null}
            {locationLabel ? (
              business.mapHref ? (
                <a
                  className={styles.infoLocation}
                  href={business.mapHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {locationText}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : (
                <span className={styles.infoLocation}>{locationText}</span>
              )
            ) : null}
          </div>
        </div>
      ) : null}
      <div className={styles.container}>
        <div className={styles.headerContent}>
          <NailoraBrand business={business} href={navigation.homeHref} />
          <nav
            className={styles.desktopNavigation}
            aria-label={navigation.label}
          >
            {navigation.items.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className={`${styles.primaryAction} ${styles.headerAction}`}
            href={navigation.action.href}
          >
            <NailoraActionLabel label={navigation.action.label} />
          </a>
          <button
            type="button"

            className={styles.menuToggle}
            aria-label={menuOpen ? navigation.closeMenu : navigation.openMenu}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav
          id={menuId}
          hidden={!menuOpen}
          className={styles.mobileNavigation}
          aria-label={navigation.label}
        >
          {navigation.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className={`${styles.primaryAction} ${styles.headerAction}`}
            href={navigation.action.href}
            onClick={() => setMenuOpen(false)}
          >
            <NailoraActionLabel label={navigation.action.label} />
          </a>
        </nav>
      </div>
    </header>
  );
}
