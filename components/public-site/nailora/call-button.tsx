"use client";

import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import styles from "./site.module.css";

export function NailoraCallButton({
  telephone,
  label,
}: {
  telephone: string;
  label: string;
}) {
  const pulseRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const syncVisibility = () => {
      if (pulseRef.current) {
        pulseRef.current.style.animationPlayState = document.hidden
          ? "paused"
          : "running";
      }
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () =>
      document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  return (
    <div className={styles.callButtonContainer}>
      <a
        className={styles.callButton}
        href={`tel:${telephone}`}
        aria-label={label}
        title={label}
      >
        <Phone size={20} aria-hidden="true" />
      </a>
      <span ref={pulseRef} className={styles.callPulse} aria-hidden="true" />
    </div>
  );
}
