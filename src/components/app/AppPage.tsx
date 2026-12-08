import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ComponentType, SVGProps } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import CheckBadge from "@/components/CheckBadge";
import ClosingCta from "@/components/home/ClosingCta";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { ChartIcon, ChatIcon, TimelineIcon } from "@/components/icons";
import { hrefFor, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import heroPhoto from "@/assets/app/hero-father-toddler.webp";
import screenHome from "@/assets/app/screen-home.webp";
import screenHealthCheck from "@/assets/app/screen-health-check.webp";
import throatPhoto from "@/assets/app/check-throat.webp";
import headPhoto from "@/assets/app/check-head.webp";
import coughPhoto from "@/assets/app/check-cough.webp";
import skinPhoto from "@/assets/app/check-skin.webp";
import vitalsPhoto from "@/assets/app/check-vitals.webp";
import "./app.css";

const PATH = "/app/";

export function appMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).appPage;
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

// The five checks, in menu order: link, and card photo (+ crop focus).
const checks: { key: CheckKey; link: LinkKey; photo: StaticImageData; focus: string }[] = [
  { key: "throat", link: "throatCheck", photo: throatPhoto, focus: "35% 50%" },
  { key: "head", link: "headCheck", photo: headPhoto, focus: "45% 50%" },
  { key: "cough", link: "coughCheck", photo: coughPhoto, focus: "38% 50%" },
  { key: "skin", link: "skinCheck", photo: skinPhoto, focus: "45% 50%" },
  { key: "vitals", link: "vitalsCheck", photo: vitalsPhoto, focus: "68% 50%" },
];

// One icon per "Also included" item, in dictionary order.
const includedIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [ChatIcon, ChartIcon, TimelineIcon];
// Items with a page of their own (LIA, Trackers), in dictionary order.
const includedLinks: (LinkKey | null)[] = ["lia", "trackers", null];

/** Age range + one-line benefit per check (Throat/Head from the home page copy). */
const checkCopy = (t: Dictionary, key: CheckKey) =>
  key === "throat" || key === "head" ? t.checks[key] : t.appPage.checks[key];

export default function AppPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const a = t.appPage;

  return (
    <SiteShell locale={locale} t={t} current="app" path={PATH}>
      {/* Hero */}
      <section className="wrap hero-sec">
        <div className="hero">
          <div className="hero-copy">
            <h1 className="h1">
              <SplitTitle text={a.hero.title.text} hl={a.hero.title.hl} />
            </h1>
            <p className="lead">{a.hero.lead}</p>
            <div className="hero-ctas">
              <AppStoreBadge t={t.common} />
              <a className="tlink" href="#checks">
                {a.hero.checksLink}
              </a>
            </div>
            <p className="small">{t.hero.note}</p>
          </div>

          <div className="hero-art" data-parallax>
            <div className="blob blob--hero-pink" aria-hidden="true" />
            <div className="blob blob--hero-blue" aria-hidden="true" />
            <Image
              className="photo img app-hero__photo"
              src={heroPhoto}
              alt={a.hero.photoAlt}
              sizes="(max-width: 900px) 78vw, 448px"
              preload
            />
            {/* Real app screen: the Health Check list (phone frame is part of the export) */}
            <Image
              className="phone phone--img"
              src={screenHealthCheck}
              alt={a.hero.screenAlt}
              sizes="(max-width: 900px) 200px, 250px"
              preload
            />
          </div>
        </div>
      </section>

      {/* Checks: five equal cards */}
      <section id="checks" className="app-checks-bg">
        <div className="wrap sec app-checks">
          <p className="eyebrow rv">{a.checks.eyebrow}</p>
          <h2 className="h2 rv split">
            <SplitTitle text={a.checks.title.text} hl={a.checks.title.hl} />
          </h2>
          <div className="five swipe">
            {checks.map((c) => {
              const copy = checkCopy(t, c.key);
              return (
                <a key={c.key} href={hrefFor(c.link, locale)} className="card rv">
                  <div className="card__visual">
                    <div className="card__media">
                      <Image
                        className="img"
                        src={c.photo}
                        alt={a.checks.photoAlts[c.key]}
                        sizes="(max-width: 900px) 70vw, (max-width: 1100px) 33vw, 230px"
                        style={{ objectPosition: c.focus }}
                      />
                    </div>
                    <CheckBadge check={c.link} />
                  </div>
                  <p className="eyebrow">{copy.ages}</p>
                  <h3 className="h3">{t.links[c.link]}</h3>
                  <p>{copy.body}</p>
                  <span className="tlink">{t.checks.learnMore}</span>
                </a>
              );
            })}
          </div>
          <p className="app-checks__note small rv">{a.checks.note}</p>
        </div>
      </section>

      {/* Also included: LIA, trackers, health timeline */}
      <section className="why-bg">
        <div className="wrap sec why app-included">
          {/* Real app screen (home: timeline update + growth trackers), on soft brand shapes */}
          <div className="why-media app-screen rv" data-parallax>
            <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
            <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
            <Image
              className="app-screen__phone"
              src={screenHome}
              alt={a.included.screenAlt}
              sizes="(max-width: 900px) 240px, 300px"
            />
          </div>
          <div className="why-copy">
            <h2 className="h2 rv split">
              <SplitTitle text={a.included.title} />
            </h2>
            <div className="app-included__list">
              {a.included.items.map((item, i) => {
                const Icon = includedIcons[i];
                return (
                  <div key={item.name} className="card rv app-feature" data-spot>
                    <span className="why__icon">
                      <Icon className="ico" color="var(--lam-navy)" />
                    </span>
                    <div className="app-feature__text">
                      <p className="eyebrow">{item.name}</p>
                      <h3 className="h3">{item.title}</h3>
                      <p>{item.body}</p>
                      {item.note && <p className="small app-feature__note">{item.note}</p>}
                      {includedLinks[i] && (
                        <a className="tlink app-feature__link" href={hrefFor(includedLinks[i], locale)}>
                          {t.checks.learnMore}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
