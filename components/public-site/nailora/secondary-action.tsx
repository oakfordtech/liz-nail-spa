import { ArrowRight } from "lucide-react";
import type { PublicSiteAction } from "@/lib/public-site/types";
import styles from "./site.module.css";

export function NailoraSecondaryAction({
  action,
}: {
  action: PublicSiteAction;
}) {
  return (
    <a className={styles.secondaryAction} href={action.href}>
      {action.label}
      <span className={styles.actionIcon}>
        <ArrowRight size={17} aria-hidden="true" />
      </span>
    </a>
  );
}
