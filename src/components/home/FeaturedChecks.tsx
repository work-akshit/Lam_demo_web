import Image from "next/image";
import CheckBadge from "@/components/CheckBadge";
import SplitTitle from "@/components/motion/SplitTitle";
import { hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import throatImg from "@/assets/home/check-throat.webp";
import headImg from "@/assets/home/check-head.webp";

export default function FeaturedChecks({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.checks;
  const featured = [
    { key: "throatCheck", image: throatImg, ...c.throat },
    { key: "headCheck", image: headImg, ...c.head },
  ] as const;

  return (
    <section className="wrap sec checks">
      <h2 className="h2 rv split">
        <SplitTitle text={c.title.text} hl={c.title.hl} />
      </h2>
      <div className="two swipe">
        {featured.map((check) => (
          <a key={check.key} href={hrefFor(check.key, locale)} className="card rv" data-tilt>
            <div className="card__visual">
              <div className="card__media">
                <Image
                  className="img"
                  src={check.image}
                  alt={check.alt}
                  sizes="(max-width: 900px) 78vw, 588px"
                />
              </div>
              <CheckBadge check={check.key} />
            </div>
            <p className="eyebrow">{check.ages}</p>
            <h3 className="h3">{t.links[check.key]}</h3>
            <p>{check.body}</p>
            <span className="tlink">{c.learnMore}</span>
          </a>
        ))}
      </div>
      <p className="checks__all rv">
        <a className="tlink" href={hrefFor("checks", locale)}>
          {c.seeAll}
        </a>
      </p>
    </section>
  );
}
