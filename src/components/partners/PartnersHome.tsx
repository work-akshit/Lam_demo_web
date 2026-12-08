import Image from "next/image";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import {
  ArrowRightIcon,
  FileTextIcon,
  HeadsetIcon,
  LinkIcon,
  PhoneCheckIcon,
  PlayIcon,
  SparkleIcon,
} from "@/components/icons";
import { hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ClinicianSummary, CoughWave, FlowDiagram, HeroVisual, ThroatCapturePhone, captureIcons } from "./Mockups";
import { PartnerClosing, SolutionCards, partnerMetadata } from "./PartnerParts";
import "@/components/info/info.css";
import "./partners.css";

const PATH = "/partners/";

export const partnersHomeMetadata = (locale: Locale) =>
  partnerMetadata(locale, PATH, getDictionary(locale).partnersPages.home.meta);

// What LAM adds: heart rate, breathing rate, cough recording, throat image, symptom summary (3D icons)
const addIcons = [
  captureIcons.heartRate,
  captureIcons.breathingRate,
  captureIcons.cough,
  captureIcons.throat,
  captureIcons.summary,
];
// How it works teaser: Trigger, Capture, Analyze, Deliver
const stepIcons = [LinkIcon, PhoneCheckIcon, SparkleIcon, FileTextIcon];

export default function PartnersHome({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.partnersPages;
  const h = p.home;

  return (
    <SiteShell locale={locale} t={t} current="partners" path={PATH} theme="partners">
      {/* Hero: white, clinician summary mockup in a light frame (spec "Partners hero") */}
      <section className="wrap info-hero p-hero p-hero--home">
        <div className="hero-copy info-hero__copy">
          <p className="eyebrow">{h.hero.eyebrow}</p>
          <h1 className="h1">
            <SplitTitle text={h.hero.title.text} hl={h.hero.title.hl} />
          </h1>
          <p className="lead">{h.hero.sub}</p>
          <div className="hero-ctas">
            <a className="btn" href={hrefFor("bookPilot", locale)}>
              {h.hero.book}
            </a>
            <a className="btn btn--ghost" href={hrefFor("partnersHow", locale)}>
              {h.hero.how}
            </a>
          </div>
        </div>
        <div className="p-hero__art" data-parallax>
          <div className="blob blob--hero-pink" aria-hidden="true" />
          <div className="blob blob--hero-blue" aria-hidden="true" />
          <HeroVisual m={p.mock} label={`${p.mock.summaryTitle} (${p.mock.demo})`} />
        </div>
      </section>

      {/* Partner video, right after the hero. Poster: a frame showing the clinician summary. */}
      <section className="wrap sec video p-video">
        <h2 className="h2 rv split">
          <SplitTitle text={h.video.title} />
        </h2>
        <p className="video__intro rv">{h.video.sub}</p>
        <div className="video__frame p-video__frame rv">
          <div className="p-video__poster" aria-hidden="true">
            <span className="p-video__shape p-video__shape--pink" />
            <span className="p-video__shape p-video__shape--blue" />
            <div className="p-video__stage">
              <ClinicianSummary m={p.mock} />
              <ThroatCapturePhone className="p-video__phone" />
            </div>
          </div>
          {/* TODO: wire up the partner video once the file / embed is supplied (copy doc: 90–120 s) */}
          <button className="play" type="button" aria-label={h.video.playAria} data-magnet>
            <PlayIcon width={26} height={26} color="var(--lam-navy)" />
          </button>
        </div>
        <p className="small rv">{h.video.caption}</p>
      </section>

      {/* The problem → What LAM adds */}
      <section className="p-soft">
        <div className="wrap sec p-gap">
          <article className="p-card p-gap__card p-gap__card--problem rv">
            {/* a voice-only call: you hear the parent, nothing else */}
            <div className="p-call" aria-hidden="true">
              <span className="p-call__icon">
                <HeadsetIcon />
              </span>
              <span className="p-call__meta">
                <b>{p.mock.onCall}</b>
                <span className="p-call__time">04:12</span>
              </span>
              <CoughWave bars={26} />
            </div>
            <h2 className="h2">{h.problem.title}</h2>
            <p>{h.problem.body}</p>
            <ul className="p-gap__list" aria-hidden="true">
              {h.adds.items.slice(1, 4).map((item) => (
                <li key={item}>
                  <span>{item}</span>
                  <b>?</b>
                </li>
              ))}
            </ul>
          </article>

          <span className="p-gap__arrow" aria-hidden="true">
            <ArrowRightIcon />
          </span>

          <article className="p-card p-gap__card p-gap__card--adds rv" style={{ ["--i" as string]: 1 }}>
            <h2 className="h2">{h.adds.title}</h2>
            <p>{h.adds.body}</p>
            <ul className="p-gap__list p-gap__list--on">
              {h.adds.items.map((item, i) => (
                <li key={item} style={{ ["--i" as string]: i }}>
                  <span>
                    <Image className="p-gap__icon" src={addIcons[i]} alt="" width={32} height={32} />
                    {item}
                  </span>
                  <b aria-hidden="true">✓</b>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* Who we work with */}
      <section id="solutions" className="wrap sec p-who">
        <h2 className="h2 rv split">
          <SplitTitle text={h.who.title} />
        </h2>
        <SolutionCards locale={locale} t={t} />
      </section>

      {/* How it works, in four steps (the full page has formats and a sample summary) */}
      <section className="p-soft">
        <div className="wrap sec p-teaser">
          <div className="p-teaser__head">
            <h2 className="h2 rv split">
              <SplitTitle text={p.how.title.text} hl={p.how.title.hl} />
            </h2>
            <a className="p-solution__more rv" href={hrefFor("partnersHow", locale)}>
              {h.hero.how}
              <ArrowRightIcon />
            </a>
          </div>
          <FlowDiagram label={p.how.stepsLabel} steps={p.how.steps} icons={stepIcons} />
        </div>
      </section>

      <PartnerClosing locale={locale} t={t} />
    </SiteShell>
  );
}
