"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./site.module.css";

export function NailoraServiceHeading({ children }: { children: ReactNode }) {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || !("IntersectionObserver" in window)) return;

    let inView = false;
    const syncPlayback = () => {
      heading.style.setProperty(
        "--ornament-play-state",
        inView && !document.hidden ? "running" : "paused",
      );
    };
    const viewportObserver = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      syncPlayback();
    });

    heading.dataset.motionReady = "true";
    syncPlayback();
    viewportObserver.observe(heading);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      viewportObserver.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      delete heading.dataset.motionReady;
      heading.style.removeProperty("--ornament-play-state");
    };
  }, []);

  return (
    <div ref={headingRef} className={styles.servicesTitle}>
      <span
        className={`${styles.serviceOrnament} ${styles.serviceHeart}`}
        aria-hidden="true"
        data-entrance-part="ornament"
      >
        <span className={styles.serviceOrnamentShape} />
      </span>
      <span
        className={`${styles.serviceOrnament} ${styles.serviceStar}`}
        aria-hidden="true"
        data-entrance-part="ornament"
      >
        <span className={styles.serviceOrnamentShape} />
      </span>
      <span
        className={`${styles.serviceOrnament} ${styles.serviceSpark}`}
        aria-hidden="true"
        data-entrance-part="ornament"
      >
        <span className={styles.serviceOrnamentShape} />
      </span>
      {children}
    </div>
  );
}
