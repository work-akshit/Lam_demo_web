import { hrefFor, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

const tabs: LinkKey[] = ["aboutMission", "aboutTeam"];

/** Mission | Team & advisors switch at the top of both About pages. */
export default function AboutTabs({ locale, t, current }: { locale: Locale; t: Dictionary; current: LinkKey }) {
  return (
    <nav className="about-tabs" aria-label={t.about.tabsLabel}>
      {tabs.map((key) => (
        <a
          key={key}
          className="about-tabs__link"
          href={hrefFor(key, locale)}
          aria-current={key === current ? "page" : undefined}
        >
          {t.links[key]}
        </a>
      ))}
    </nav>
  );
}
