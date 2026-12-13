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
  variant?: "primary" | "inverse" | "secondary";
}) {
  const prominent = variant !== "secondary";
  const className = `${styles[`${variant}Action`]} ${prominent ? styles.actionWithIcon : ""}`;
  return (
    <a className={className} href={action.href} data-entrance-part="action">
      <NailoraActionLabel label={action.label} />
      {prominent ? (
        <span className={styles.actionIcon} aria-hidden="true">
          <ArrowRight size={14} />
          <ArrowRight size={14} />
        </span>
      ) : null}
    </a>
  );
}
