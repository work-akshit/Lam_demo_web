import type { Metadata } from "next";
import Image from "next/image";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import CheckBadge from "@/components/CheckBadge";
import ClosingCta from "@/components/home/ClosingCta";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import {
  HeadsetIcon,
  MapPinIcon,
  MoonIcon,
  PhoneCheckIcon,
  StethoscopeIcon,
  TimelineIcon,
  VideoIcon,
} from "@/components/icons";
import { checkLinks, hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import AboutTabs from "./AboutTabs";
import heroPhoto from "@/assets/about/mission-hero.webp";
import storyPhoto from "@/assets/about/mission-story.webp";
import liaChat from "@/assets/home/step-1-lia-chat.webp";
import "./info.css";

const PATH = "/about/mission/";

export function missionMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).missionPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: locale === "en" ? PATH : `/fr${PATH}`,
      languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH },
    },
  };
}

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
// Where the checks are going: nurse lines, virtual care, clinics.
const hubIcons: Icon[] = [HeadsetIcon, VideoIcon, StethoscopeIcon];
const factIcons: Icon[] = [TimelineIcon, MapPinIcon];

/** The real LIA chat screen in the hero phone, with a 2:00 status bar. */
function NightPhone({ time, alt }: { time: string; alt: string }) {
  return (
    <div className="phone mission-phone">
      <span className="mission-phone__status" aria-hidden="true">
        <span className="mission-phone__time">
          {time}
          <MoonIcon />
        </span>
        <span className="mission-phone__island" />
        <svg className="mission-phone__sys" viewBox="0 0 40 12">
          <rect x="0" y="7" width="3" height="5" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="1" width="3" height="11" rx="1" />
          <rect x="22.5" y="1.5" width="15" height="9" rx="2.5" fill="none" stroke="currentColor" />
          <rect x="24.5" y="3.5" width="8" height="5" rx="1.2" />
          <rect x="38.5" y="4.5" width="1.5" height="3" rx="0.7" />
        </svg>
      </span>
      <Image className="mission-phone__screen" src={liaChat} alt={alt} sizes="220px" preload />
    </div>
  );
}

export default function MissionPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const m = t.missionPage;

  return (
    <SiteShell locale={locale} t={t} current="aboutMission" path={PATH}>
      {/* Hero */}
      <section className="wrap hero-sec">
        <div className="hero">
          <div className="hero-copy">
            <AboutTabs locale={locale} t={t} current="aboutMission" />
            <h1 className="h1">
              <SplitTitle text={m.hero.title.text} hl={m.hero.title.hl} />
            </h1>
            <p className="lead">{m.hero.lead}</p>
          </div>
          <div className="hero-art" data-parallax>
            <div className="blob blob--hero-pink" aria-hidden="true" />
            <div className="blob blob--hero-blue" aria-hidden="true" />
            <Image
              className="photo img"
              src={heroPhoto}
              alt={m.hero.photoAlt}
              sizes="(max-width: 900px) 78vw, 448px"
              style={{ objectPosition: "50% 50%" }}
              preload
            />
            <NightPhone time={m.hero.clock} alt={m.hero.screenAlt} />
          </div>
        </div>
      </section>

      {/* The problem → What we do */}
      <section className="wrap sec mission-split">
        <article className="mission-card mission-card--problem rv" data-spot>
          <span className="mission-card__icon" aria-hidden="true">
            <MoonIcon />
          </span>
          <h2 className="h2">{m.problem.title}</h2>
          <p>{m.problem.body}</p>
          <svg className="mission-stars" viewBox="0 0 120 80" aria-hidden="true">
            <path d="M20 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" style={{ "--i": 0 } as CSSProperties} />
            <path d="M88 10l1.5 3.5 3.5 1.5-3.5 1.5L88 20l-1.5-3.5L83 15l3.5-1.5z" style={{ "--i": 1 } as CSSProperties} />
            <path d="M62 46l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" style={{ "--i": 2 } as CSSProperties} />
            <circle cx="108" cy="52" r="2.5" style={{ "--i": 3 } as CSSProperties} />
            <circle cx="44" cy="64" r="2" style={{ "--i": 4 } as CSSProperties} />
          </svg>
        </article>

        <span className="mission-split__arrow" aria-hidden="true">
          <svg viewBox="0 0 64 24">
            <path className="mission-split__line" d="M2 12h56" pathLength={1} />
            <path d="M50 4l8 8-8 8" />
          </svg>
        </span>

        <article className="mission-card mission-card--what rv" data-spot>
          <span className="mission-card__icon" aria-hidden="true">
            <PhoneCheckIcon />
          </span>
          <h2 className="h2">{m.what.title}</h2>
          <p>{m.what.body}</p>
          <div className="mission-checks">
            <p className="eyebrow">{m.what.checksLabel}</p>
            <ul role="list">
              {checkLinks.map((key, i) => (
                <li key={key} style={{ "--i": i } as CSSProperties}>
                  <a href={hrefFor(key, locale)} aria-label={t.links[key]}>
                    <CheckBadge check={key} inline />
                    <span>{m.what.checks[i]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      {/* Our story */}
      <section className="why-bg">
        <div className="wrap sec why mission-story">
          <div className="why-media rv" data-parallax>
            <div className="blob blob--why" aria-hidden="true" />
            <Image
              className="img"
              src={storyPhoto}
              alt={m.story.photoAlt}
              sizes="(max-width: 900px) 100vw, 560px"
              style={{ objectPosition: "40% 50%" }}
            />
          </div>
          <div className="why-copy">
            <h2 className="h2 rv split">
              <SplitTitle text={m.story.title} />
            </h2>
            <p className="lead rv">{m.story.body}</p>
            <dl className="mission-facts rv">
              {m.story.facts.map((fact, i) => {
                const FactIcon = factIcons[i];
                return (
                  <div key={fact.label} className="mission-fact">
                    <FactIcon className="mission-fact__icon" aria-hidden="true" />
                    <dt className="small">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      {/* Where we're going: the same checks, carried further */}
      <section className="wrap sec mission-going">
        <div className="mission-going__intro">
          <h2 className="h2 rv split">
            <SplitTitle text={m.going.title} />
          </h2>
          <p className="lead rv">{m.going.body}</p>
        </div>
        {/* Hub: the same five checks branch out to each service at once (no order between them) */}
        <div className="mission-hub rv" role="group" aria-label={m.going.pathLabel}>
          <span className="mission-hub__checks" aria-hidden="true">
            {checkLinks.map((key) => (
              <CheckBadge key={key} check={key} inline />
            ))}
          </span>
          <span className="mission-hub__trunk" aria-hidden="true" />
          <ul className="mission-hub__stops" role="list">
            {m.going.stops.map((label, i) => {
              const StopIcon = hubIcons[i];
              return (
                <li key={label} className="mission-hub__stop" style={{ "--i": i } as CSSProperties}>
                  <span className="mission-hub__icon" aria-hidden="true">
                    <StopIcon />
                  </span>
                  <span className="mission-hub__label">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mission-going__link rv">
          <a className="tlink" href={hrefFor("partners", locale)}>
            {m.going.partnerLink} →
          </a>
        </p>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
