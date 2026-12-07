import Image, { type StaticImageData } from "next/image";
import AppStoreBadge from "@/components/AppStoreBadge";
import SplitTitle from "@/components/motion/SplitTitle";
import { hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import familyPhoto from "@/assets/home/family-feeling-better.webp";

type Props = {
  locale: Locale;
  t: Dictionary;
  /** Page-specific closing photo (the spec gives each check page its own); defaults to the family photo. */
  photo?: StaticImageData;
  photoAlt?: string;
};

export default function ClosingCta({ locale, t, photo = familyPhoto, photoAlt }: Props) {
  const c = t.cta;
  return (
    <section className="cta-bg">
      <div className="wrap sec why">
        <div className="cta-copy">
          <h2 className="h2 rv split">
            <SplitTitle text={c.title.text} hl={c.title.hl} />
          </h2>
          <div className="rv">
            <AppStoreBadge t={t.common} />
          </div>
          <p className="small rv">
            {c.partnersText}{" "}
            <a className="tlink tlink--plain" href={hrefFor("partners", locale)}>
              {c.partnersLink}
            </a>
          </p>
        </div>
        <Image
          className="img rv cta-image"
          src={photo}
          alt={photoAlt ?? c.photoAlt}
          sizes="(max-width: 900px) 100vw, 560px"
        />
      </div>
    </section>
  );
}
