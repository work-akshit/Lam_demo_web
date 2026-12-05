import { APP_STORE_URL } from "@/data/site";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = {
  t: Dictionary["common"];
  size?: "md" | "sm";
  className?: string;
};

export default function AppStoreBadge({ t, size = "md", className = "" }: Props) {
  const classes = ["badge", size === "sm" ? "badge--sm" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} href={APP_STORE_URL} aria-label={t.appStoreAria}>
      <span>
        <small>{t.appStoreSmall}</small>
        <b>{t.appStoreName}</b>
      </span>
    </a>
  );
}
