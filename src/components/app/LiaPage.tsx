import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import ClosingCta from "@/components/home/ClosingCta";
import HowItWorks from "@/components/home/HowItWorks";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { AlertIcon, ArrowUpIcon } from "@/components/icons";
import { hrefFor, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import throatPink from "@/assets/icons/check-throat-pink.png";
import headBlue from "@/assets/icons/check-head-blue.png";
import coughPink from "@/assets/icons/check-cough-pink.png";
import skinBlue from "@/assets/icons/check-skin-blue.png";
import vitalsPink from "@/assets/icons/check-vitals-pink.png";
import lamMark from "@/assets/lam-mark.webp";
import "./lia.css";

const PATH = "/app/lia/";

export function liaMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).liaPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: locale === "en" ? PATH : `/fr${PATH}`,
      languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH },
    },
  };
}

type CheckKey = "throat" | "head" | "cough" | "skin" | "vitals";

// The five checks, in menu order, with their 3D icon (pink / blue alternating).
const checks: { key: CheckKey; link: LinkKey; icon: StaticImageData; tone: "pink" | "blue" }[] = [
  { key: "throat", link: "throatCheck", icon: throatPink, tone: "pink" },
  { key: "head", link: "headCheck", icon: headBlue, tone: "blue" },
  { key: "cough", link: "coughCheck", icon: coughPink, tone: "pink" },
  { key: "skin", link: "skinCheck", icon: skinBlue, tone: "blue" },
  { key: "vitals", link: "vitalsCheck", icon: vitalsPink, tone: "pink" },
];

/** LIA's avatar: the wings-and-halo mark from the LAM logo, on a white circle. */
function LiaAvatar({ className }: { className?: string }) {
  return (
    <span className={`lia-avatar ${className ?? ""}`} aria-hidden="true">
      <Image src={lamMark} alt="" sizes="48px" />
    </span>
  );
}

export default function LiaPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const l = t.liaPage;

  return (
    <SiteShell locale={locale} t={t} current="app" path={PATH}>
      {/* Hero: copy + an example chat with LIA, the checks floating around it */}
      <section className="wrap hero-sec">
        <div className="hero lia-hero">
          <div className="hero-copy">
            <p className="eyebrow lia-eyebrow">
              <LiaAvatar className="lia-avatar--xs" />
              {l.hero.eyebrow}
            </p>
            <h1 className="h1">
              <SplitTitle text={l.hero.title.text} hl={l.hero.title.hl} />
            </h1>
            <p className="lead">{l.hero.lead}</p>
            <div className="hero-ctas">
              <AppStoreBadge t={t.common} />
            </div>
            <p className="lia-note small">
              <AlertIcon width={18} height={18} aria-hidden="true" />
              {l.hero.note}
            </p>
          </div>

          <div className="hero-art lia-art" data-parallax>
            <div className="blob blob--hero-pink" aria-hidden="true" />
            <div className="blob blob--hero-blue" aria-hidden="true" />
            {checks.map((c, i) => (
              <span key={c.key} className={`lia-float lia-float--${i + 1}`} aria-hidden="true">
                <Image src={c.icon} alt="" sizes="64px" />
              </span>
            ))}

            <figure className="lia-phone" aria-label={l.chat.aria}>
              <div className="lia-phone__head">
                <LiaAvatar />
                <span className="lia-phone__name">{l.chat.name}</span>
              </div>
              <div className="lia-phone__thread">
                {l.chat.messages.map((m, i) => (
                  <div
                    key={m.text}
                    className={`lia-msg lia-msg--${m.from}`}
                    style={{ "--i": i } as CSSProperties}
                  >
                    {m.from === "lia" && <LiaAvatar />}
                    <p>{m.text}</p>
                  </div>
                ))}
                <div className="lia-msg lia-msg--action" style={{ "--i": l.chat.messages.length } as CSSProperties}>
                  <span className="lia-action">
                    <Image src={throatPink} alt="" sizes="28px" />
                    {l.chat.action}
                  </span>
                </div>
              </div>
              <div className="lia-phone__input">
                <span>{l.chat.input}</span>
                <span className="lia-phone__send">
                  <ArrowUpIcon width={16} height={16} />
                </span>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* How it works: the home page's four steps, starting with "Tell LIA" */}
      <HowItWorks t={t.how} />

      {/* Works with every check: each check page's LIA line */}
      <section className="lia-checks-bg">
        <div className="wrap sec lia-checks">
          <p className="eyebrow rv">{t.links.checks}</p>
          <h2 className="h2 rv split">
            <SplitTitle text={l.checks.title} />
          </h2>
          <ul className="lia-checks__list">
            {checks.map((c) => (
              <li key={c.key} className="rv">
                <a href={hrefFor(c.link, locale)} className={`card lia-check lia-check--${c.tone}`} data-spot>
                  <div className="lia-check__top">
                    <span className="lia-check__icon">
                      <Image src={c.icon} alt="" sizes="56px" />
                    </span>
                    <h3 className="h3">{t.links[c.link]}</h3>
                  </div>
                  <div className="lia-check__quote">
                    <LiaAvatar />
                    <p>{t.checkPages[c.key].how.lia}</p>
                  </div>
                  <span className="tlink">{t.checks.learnMore}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
