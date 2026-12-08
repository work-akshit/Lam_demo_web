import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import CheckBadge from "@/components/CheckBadge";
import ClosingCta from "@/components/home/ClosingCta";
import CountUpText from "@/components/motion/CountUpText";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import {
  AlertIcon,
  ChatIcon,
  CheckCircleIcon,
  HeartIcon,
  LungsIcon,
  PillIcon,
  StethoscopeIcon,
  TimelineIcon,
} from "@/components/icons";
import { links, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { coughShapes } from "./CoughShapes";
import CoughTrackCard from "./CoughTrackCard";
import { headShapes } from "./HeadShapes";
import { skinShapes } from "./SkinShapes";
import VitalTrace from "./VitalTrace";
import { vitalsShapes } from "./VitalsShapes";
import VitalsTrackCard from "./VitalsTrackCard";
import SkinTrackCard from "./SkinTrackCard";
import HeadTrackCard from "./HeadTrackCard";
import { throatShapes } from "./ThroatShapes";
import headHero from "@/assets/checks/head/hero.webp";
import headScreen from "@/assets/checks/head/screen-capture.webp";
import headClosing from "@/assets/checks/head/closing.webp";
import throatHero from "@/assets/checks/throat/hero.webp";
import throatScreen from "@/assets/checks/throat/screen-capture.webp";
import throatClosing from "@/assets/checks/throat/closing.webp";
import throatIcon from "@/assets/icons/circle-throat.png";
import coughHero from "@/assets/checks/cough/hero.webp";
import coughScreen from "@/assets/checks/cough/screen-capture.webp";
import coughClosing from "@/assets/checks/cough/closing.webp";
import skinHero from "@/assets/checks/skin/hero.webp";
import skinScreen from "@/assets/checks/skin/screen-capture.webp";
import skinRashScreen from "@/assets/checks/skin/screen-rash.webp";
import skinClosing from "@/assets/checks/skin/closing.webp";
import vitalsHero from "@/assets/checks/vitals/hero.webp";
import vitalsScreen from "@/assets/checks/vitals/screen-capture.webp";
import vitalsClosing from "@/assets/checks/vitals/closing.webp";
import "./checks.css";

export type CheckSlug = keyof Dictionary["checkPages"];

type CheckConfig = {
  link: LinkKey;
  hero: StaticImageData;
  /** object-position for the hero photo's 4:5 crop */
  heroFocus: string;
  screen: StaticImageData;
  /**
   * Motion over `screen`, in % of the image. Camera checks: a scan line sweeping the capture
   * template. Audio checks: rings pulsing out from the record button.
   */
  capture:
    | { kind: "scan"; top: string; height: string; side: string; radius?: string }
    | {
        kind: "pulse";
        x: string;
        y: string;
        size: string;
        /** how far the rings grow (default 2.1×) */
        scale?: number;
        /** heartbeat rhythm: two quick rings, "lub-dub" */
        beat?: boolean;
        color?: string;
      };
  /** A different screen for "How it works" (e.g. a later step), with its own capture area. */
  howScreen?: { src: StaticImageData; capture: CheckConfig["capture"] };
  closing: StaticImageData;
  /** one small illustration per condition card, in dictionary order */
  conditionArt?: ComponentType<SVGProps<SVGSVGElement>>[];
};

// Per-check assets. Add the other four checks here as their pages are built.
const config: Record<CheckSlug, CheckConfig> = {
  head: {
    link: "headCheck",
    hero: headHero,
    heroFocus: "42% 50%",
    screen: headScreen,
    capture: { kind: "scan", top: "29%", height: "49%", side: "8%" },
    closing: headClosing,
    conditionArt: headShapes,
  },
  throat: {
    link: "throatCheck",
    hero: throatHero,
    heroFocus: "38% 50%",
    screen: throatScreen,
    capture: { kind: "scan", top: "30%", height: "41%", side: "6%" },
    closing: throatClosing,
    conditionArt: throatShapes,
  },
  cough: {
    link: "coughCheck",
    hero: coughHero,
    heroFocus: "55% 50%",
    screen: coughScreen,
    capture: { kind: "pulse", x: "50%", y: "80.6%", size: "27%" },
    closing: coughClosing,
    conditionArt: coughShapes,
  },
  skin: {
    link: "skinCheck",
    hero: skinHero,
    heroFocus: "48% 50%",
    screen: skinScreen,
    // the square photo frame: baby's hand (step 1/3) in the hero, a rash on the back (2/3) below
    capture: { kind: "scan", top: "27.4%", height: "38.2%", side: "13.8%", radius: "10%" },
    howScreen: {
      src: skinRashScreen,
      capture: { kind: "scan", top: "32.4%", height: "38.3%", side: "13.8%", radius: "10%" },
    },
    closing: skinClosing,
    conditionArt: skinShapes,
  },
  vitals: {
    link: "vitalsCheck",
    hero: vitalsHero,
    heroFocus: "72% 50%",
    screen: vitalsScreen,
    // heartbeat rings around the measuring circle
    capture: { kind: "pulse", x: "50.1%", y: "45.6%", size: "61%", scale: 1.22, beat: true, color: "rgba(95, 214, 251, 0.9)" },
    closing: vitalsClosing,
    conditionArt: vitalsShapes,
  },
};

const pathOf = (check: CheckSlug) => links[config[check].link];

/**
 * The stat ring's arc, in % of the circle: from 0 to the stat's number by default (50%, 90%),
 * or a segment (`ring`), e.g. days 3–5 of a week.
 */
function ringVars(stat: { value: string; ring?: { from: number; len: number } }) {
  const { from, len } = stat.ring ?? { from: 0, len: parseInt(stat.value, 10) };
  return { "--from": from, "--len": len } as CSSProperties;
}

// Care path (Throat): the check, a doctor, treatment, then the Medication Tracker.
const carePathIcons = [
  <Image key="check" src={throatIcon} alt="" width={48} height={48} />,
  <StethoscopeIcon key="doctor" />,
  <PillIcon key="treat" />,
  <TimelineIcon key="track" />,
];

export function checkMetadata(check: CheckSlug, locale: Locale): Metadata {
  const m = getDictionary(locale).checkPages[check].meta;
  const path = pathOf(check);
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: locale === "en" ? path : `/fr${path}`,
      languages: { en: path, fr: `/fr${path}`, "x-default": path },
    },
  };
}

/**
 * A check's app screen with motion over it: a soft scanning line sweeping its capture template,
 * or rings pulsing from the record button. `className` positions the frame (hero phone slot or
 * section phone).
 */
function ScanPhone({
  src,
  alt,
  sizes,
  className,
  preload = false,
  capture,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className: string;
  preload?: boolean;
  capture: CheckConfig["capture"];
}) {
  const vars =
    capture.kind === "scan"
      ? {
          "--scan-top": capture.top,
          "--scan-h": capture.height,
          "--scan-side": capture.side,
          "--scan-radius": capture.radius,
        }
      : {
          "--pulse-x": capture.x,
          "--pulse-y": capture.y,
          "--pulse-size": capture.size,
          "--pulse-scale": capture.scale,
          "--pulse-color": capture.color,
        };
  const effect =
    capture.kind === "scan"
      ? "scan-phone__scan"
      : capture.beat
        ? "scan-phone__pulse scan-phone__pulse--beat"
        : "scan-phone__pulse";
  return (
    <div className={`scan-phone ${className}`} style={vars as CSSProperties}>
      <Image className="scan-phone__img" src={src} alt={alt} sizes={sizes} preload={preload} />
      <span className={effect} aria-hidden="true" />
    </div>
  );
}

export default function CheckPage({ check, locale }: { check: CheckSlug; locale: Locale }) {
  const t = getDictionary(locale);
  const shared = t.checkPage;
  const c = t.checkPages[check];
  const cfg = config[check];
  // tick marks around the stat ring (e.g. the 7 days of a week)
  const stat = "stat" in c.created ? c.created.stat : null;
  const ticks = (stat as { ticks?: number } | null)?.ticks ?? 0;

  return (
    <SiteShell locale={locale} t={t} current={cfg.link} path={pathOf(check)}>
      {/* Hero */}
      <section className="wrap hero-sec">
        <div className="hero">
          <div className="hero-copy">
            <div className="check-hero__tag">
              <CheckBadge check={cfg.link} inline />
              <span className="chip">{c.hero.ages}</span>
            </div>
            <h1 className="h1">
              <SplitTitle text={c.hero.title.text} hl={c.hero.title.hl} />
            </h1>
            <p className="lead">{c.hero.lead}</p>
            <div className="hero-ctas">
              <AppStoreBadge t={t.common} />
              <a className="tlink" href="#how">
                {shared.howLink}
              </a>
            </div>
            <p className="small">{c.hero.note}</p>
          </div>

          <div className="hero-art" data-parallax>
            <div className="blob blob--hero-pink" aria-hidden="true" />
            <div className="blob blob--hero-blue" aria-hidden="true" />
            <Image
              className="photo img"
              src={cfg.hero}
              alt={c.hero.photoAlt}
              sizes="(max-width: 900px) 78vw, 448px"
              style={{ objectPosition: cfg.heroFocus }}
              preload
            />
            <ScanPhone
              className="phone phone--img"
              src={cfg.screen}
              alt={c.hero.screenAlt}
              sizes="(max-width: 900px) 200px, 250px"
              preload
              capture={cfg.capture}
            />
          </div>
        </div>
      </section>

      {/* Who it's for + the key number */}
      <section className="wrap sec check-created">
        <div className="check-created__copy">
          <h2 className="h2 rv split">
            <SplitTitle text={c.created.title} />
          </h2>
          {c.created.body.map((p) => (
            <p key={p} className="rv">
              {p}
            </p>
          ))}
        </div>
        {stat ? (
          <div className="check-stat rv" aria-label={`${stat.value} ${stat.label}`}>
            <div className="blob check-stat__blob" aria-hidden="true" />
            <div className="check-stat__ring" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="statRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FF9FAA" />
                    <stop offset="1" stopColor="#84D2E5" />
                  </linearGradient>
                </defs>
                <circle className="check-stat__track" cx="60" cy="60" r="52" />
                <circle
                  className="check-stat__arc"
                  cx="60"
                  cy="60"
                  r="52"
                  pathLength={100}
                  style={ringVars(stat)}
                />
                {ticks > 0 && (
                  <g className="check-stat__ticks">
                    {Array.from({ length: ticks }, (_, i) => (
                      <line key={i} x1="105" y1="60" x2="119" y2="60" transform={`rotate(${(360 / ticks) * i} 60 60)`} />
                    ))}
                  </g>
                )}
              </svg>
              <p className="check-stat__value">
                <CountUpText text={stat.value} />
              </p>
            </div>
            <p className="check-stat__label" aria-hidden="true">
              {stat.label}
            </p>
          </div>
        ) : (
          "measures" in c.created && (
            // What the check measures (Vitals): each with a live trace, no numbers.
            <div className="check-stat check-measures rv">
              <div className="blob check-stat__blob" aria-hidden="true" />
              <ul className="check-measures__list" role="list">
                {c.created.measures.map((m, i) => (
                  <li key={m} className="check-measures__item" style={{ "--i": i } as CSSProperties}>
                    <span
                      className={`check-measures__icon check-measures__icon--${i === 0 ? "heart" : "breath"}`}
                      aria-hidden="true"
                    >
                      {i === 0 ? <HeartIcon /> : <LungsIcon />}
                    </span>
                    <span className="check-measures__name">{m}</span>
                    <VitalTrace kind={i === 0 ? "heart" : "breath"} className="check-measures__trace" />
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </section>

      {/* How it works: the app screen + the explanation */}
      <section id="how" className="how check-how">
        <div className="wrap sec why">
          <div className="why-media app-screen rv" data-parallax>
            <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
            <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
            <ScanPhone
              className="app-screen__phone"
              src={cfg.howScreen?.src ?? cfg.screen}
              alt={"screenAlt" in c.how ? c.how.screenAlt : c.hero.screenAlt}
              sizes="(max-width: 900px) 240px, 300px"
              capture={cfg.howScreen?.capture ?? cfg.capture}
            />
          </div>
          <div className="why-copy">
            <h2 className="h2 rv split">
              <SplitTitle text={c.how.title} />
            </h2>
            {c.how.body.map((p) => (
              <p key={p} className="rv check-how__p">
                {p}
              </p>
            ))}
            <div className="lia-bubble rv">
              <span className="lia-bubble__avatar" aria-hidden="true">
                <ChatIcon width={22} height={22} />
              </span>
              <div className="lia-bubble__body">
                <p className="lia-bubble__name">LIA</p>
                <p>{c.how.lia}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monitoring: intro + numbered steps */}
      <section className="wrap sec check-monitor">
        <div className="check-monitor__intro">
          <h2 className="h2 rv split">
            <SplitTitle text={c.monitor.title} />
          </h2>
          <p className="lead rv">{c.monitor.body}</p>
        </div>
        {/* Timeline: numbered dots joined by a line that draws across (down on phones) */}
        <ol className="check-steps rv" role="list">
          {c.monitor.steps.map((step, i) => (
            <li key={step.title} className="check-steps__item rv">
              <span className="check-step__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="check-step" data-spot>
                <h3 className="h3">{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Tracking. With an `action` (Throat): next steps + care path. Otherwise: text + trackers list + drawn card. */}
      <section className="why-bg">
        {c.track.action ? (
          <div className="wrap sec why check-track check-care">
            <div className="why-copy">
              <h2 className="h2 rv split">
                <SplitTitle text={c.track.action.title} />
              </h2>
              <p className="rv">{c.track.action.body}</p>
              <div className="check-care__track rv">
                <span className="check-care__track-icon" aria-hidden="true">
                  <TimelineIcon />
                </span>
                <div>
                  <h3 className="h3">{c.track.title}</h3>
                  <p>{c.track.body}</p>
                </div>
              </div>
            </div>
            <div className="why-media track-art rv" data-parallax>
              <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
              <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
              <ol className="track-card care-path" aria-label={c.track.action.pathLabel}>
                {c.track.action.path.map((step, i, all) => (
                  <li key={step.title} className="care-path__step" style={{ "--i": i } as CSSProperties}>
                    <span className="care-path__icon" aria-hidden="true">
                      {carePathIcons[i]}
                    </span>
                    <span className="care-path__text">
                      <strong>{step.title}</strong>
                      <span className={i === 0 ? "care-path__quote" : undefined}>{step.body}</span>
                      {i === all.length - 1 && (
                        <span className="care-path__doses" aria-hidden="true">
                          {Array.from({ length: 7 }, (_, d) => (
                            <span key={d} className="care-path__dose" style={{ "--d": d } as CSSProperties} />
                          ))}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div className="wrap sec why check-track">
            <div className="why-copy">
              <h2 className="h2 rv split">
                <SplitTitle text={c.track.title} />
              </h2>
              <p className="rv">{c.track.body}</p>
              {c.track.list.length > 0 && (
                <ul className="check-list" role="list">
                  {c.track.list.map((item) => (
                    <li key={item} className="rv">
                      <CheckCircleIcon className="check-list__icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {"chart" in c.track && (
              <div className="why-media track-art rv" data-parallax>
                <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
                <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
                <CoughTrackCard labels={c.track.chart} />
              </div>
            )}
            {"trends" in c.track && (
              <div className="why-media track-art rv" data-parallax>
                <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
                <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
                <VitalsTrackCard labels={c.track.trends} />
              </div>
            )}
            {"rash" in c.track && (
              <div className="why-media track-art rv" data-parallax>
                <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
                <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
                <SkinTrackCard labels={c.track.rash} />
              </div>
            )}
            {"visual" in c.track && (
              <div className="why-media track-art rv" data-parallax>
                <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
                <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
                <HeadTrackCard labels={c.track.visual} />
              </div>
            )}
          </div>
        )}
      </section>

      {/* App features */}
      <section className="wrap sec check-features">
        <p className="eyebrow rv">{shared.featuresEyebrow}</p>
        <h2 className="h2 rv split">
          <SplitTitle text={c.features.title} />
        </h2>
        <ul
          className="check-features__grid"
          role="list"
          style={{ "--cols": Math.min(c.features.items.length, 4) } as CSSProperties}
        >
          {c.features.items.map((item, i) => (
            <li key={item} className="check-feature rv" style={{ "--rv-delay": `${i * 80}ms` } as CSSProperties}>
              <span className="check-feature__icon" aria-hidden="true">
                <CheckCircleIcon width={24} height={24} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Conditions it can help with */}
      <section className="check-conditions-bg">
        <div className="wrap sec check-conditions">
          <p className="eyebrow rv">{shared.conditionsEyebrow}</p>
          <h2 className="h2 rv split">
            <SplitTitle text={c.conditions.title} />
          </h2>
          <p className="check-conditions__intro rv">{c.conditions.intro}</p>
          <div
            className="check-conditions__grid"
            style={{ "--cols": Math.min(c.conditions.items.length, 4) } as CSSProperties}
          >
            {c.conditions.items.map((item, i) => {
              const Art = cfg.conditionArt?.[i];
              return (
                <article
                  key={item.name}
                  className="check-condition rv"
                  data-spot
                  style={{ "--rv-delay": `${i * 80}ms` } as CSSProperties}
                >
                  {Art && (
                    <span className="check-condition__art">
                      <Art width={68} height={68} />
                    </span>
                  )}
                  <h3 className="h3">{item.name}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency box (every check page) */}
      <section className="wrap check-emergency-sec">
        <div className="check-emergency rv" role="note">
          <AlertIcon className="check-emergency__icon" />
          <div>
            <p className="check-emergency__title">{shared.emergency.title}</p>
            <p>{shared.emergency.body}</p>
          </div>
        </div>
      </section>

      <ClosingCta locale={locale} t={t} photo={cfg.closing} photoAlt={c.closingPhotoAlt} />
    </SiteShell>
  );
}
