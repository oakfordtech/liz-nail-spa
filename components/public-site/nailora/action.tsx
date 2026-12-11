import { ArrowRight } from "lucide-react";
import type { PublicSiteAction } from "@/lib/public-site/types";
import styles from "./site.module.css";

export function NailoraActionLabel({ label }: { label: string }) {
  return (
    <span className={styles.actionLabel}>
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );
}

export function NailoraAction({
  action,
  variant = "secondary",
}: {
  action: PublicSiteAction;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      className={`${variant === "primary" ? styles.primaryAction : styles.secondaryAction} ${styles.actionWithIcon}`}
      href={action.href}
    >
      <NailoraActionLabel label={action.label} />
      <span className={styles.actionIcon} aria-hidden="true">
        <ArrowRight size={14} />
        <ArrowRight size={14} />
      </span>
    </a>
  );
}
