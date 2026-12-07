import Image from "next/image";
import AppStoreBadge from "@/components/AppStoreBadge";
import RotatingWords from "@/components/motion/RotatingWords";
import SplitTitle from "@/components/motion/SplitTitle";
import type { Dictionary } from "@/i18n/get-dictionary";
import heroPhoto from "@/assets/home/hero-mother-baby.webp";

function ResultPhone({ t }: { t: Dictionary["hero"]["phone"] }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__screen">
        <div className="phone__status">
          <span>9:41</span>
          <span>LAM</span>
        </div>
        <p className="phone__title">{t.title}</p>
        <p className="phone__muted">{t.child}</p>
        <div className="phone__alert">
          <p className="phone__alert-title">{t.alertTitle}</p>
          <p>{t.alertBody}</p>
        </div>
        <p className="phone__label">{t.label}</p>
        {t.bullets.map((b) => (
          <p key={b} className="phone__bullet">
            <span>●</span>
            {b}
          </p>
        ))}
        <div className="phone__footer">
          <span className="phone__button">{t.button}</span>
          <p className="phone__fineprint">{t.fineprint}</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ t }: { t: Dictionary }) {
  const h = t.hero;
  return (
    <section className="wrap hero-sec">
      <div className="hero">
        <div className="hero-copy">
          <h1 className="h1">
            <SplitTitle text={h.title.text} hl={h.title.hl} />
          </h1>
          <RotatingWords prefix={h.rotator.prefix} words={h.rotator.words} suffix={h.rotator.suffix} />
          <p className="lead">{h.lead}</p>
          <div className="hero-ctas">
            <AppStoreBadge t={t.common} />
            <a className="tlink" href="#how">
              {h.howLink}
            </a>
          </div>
          <p className="small">{h.note}</p>
        </div>

        <div className="hero-art" data-parallax>
          <div className="blob blob--hero-pink" aria-hidden="true" />
          <div className="blob blob--hero-blue" aria-hidden="true" />
          <Image
            className="photo img"
            src={heroPhoto}
            alt={h.photoAlt}
            sizes="(max-width: 900px) 78vw, 448px"
            preload
          />
          <ResultPhone t={h.phone} />
        </div>
      </div>
    </section>
  );
}
