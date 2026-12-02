import { useTranslations } from "next-intl";
import { OakfordMark } from "./oakford-mark";

export function OakfordCredit({ markClassName }: { markClassName?: string }) {
  const t = useTranslations("PublicSitePlatform");

  return (
    <a href="https://www.oakford.tech/">
      <span>{t("attribution")}</span>
      <OakfordMark className={markClassName} />
    </a>
  );
}
