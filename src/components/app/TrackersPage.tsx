import type { Metadata } from "next";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import ClosingCta from "@/components/home/ClosingCta";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import TrackerShowcase from "./TrackerShowcase";
import { CheckIcon, ClockIcon, FileTextIcon, PillIcon, SparkleIcon } from "@/components/icons";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import screenHome from "@/assets/app/screen-home.webp";
import screenTimeline from "@/assets/home/step-4-timeline.webp";
import "./trackers.css";

const PATH = "/app/trackers/";

export function trackersMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).trackersPage;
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

/* ---------- Page ---------- */

export default function TrackersPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const k = t.trackersPage;
  const tr = k.trackers;

  // Floating chips beside the hero phone: tracker name + a demo value.
  const chips: { name: string; value: string; icon: Icon; tone: "blue" | "pink" }[] = [
    { name: tr.milestones.name, value: k.chips.milestones, icon: SparkleIcon, tone: "pink" },
    { name: tr.tummy.name, value: k.chips.tummy, icon: ClockIcon, tone: "blue" },
    { name: tr.medication.name, value: k.chips.medication, icon: PillIcon, tone: "pink" },
  ];

  return (
    <SiteShell locale={locale} t={t} current="app" path={PATH}>
      {/* Hero: copy + the real app home screen (growth trackers), other trackers floating beside it */}
      <section className="wrap hero-sec">
        <div className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{k.hero.eyebrow}</p>
            <h1 className="h1">
              <SplitTitle text={k.hero.title.text} hl={k.hero.title.hl} />
            </h1>
            <p className="lead">{k.hero.lead}</p>
            <div className="hero-ctas">
              <AppStoreBadge t={t.common} />
            </div>
            <p className="small">{t.hero.note}</p>
          </div>

          <div className="hero-art tk-art" data-parallax>
            <div className="blob blob--hero-pink" aria-hidden="true" />
            <div className="blob blob--hero-blue" aria-hidden="true" />
            <Image
              className="tk-art__phone"
              src={screenHome}
              alt={t.appPage.included.screenAlt}
              sizes="(max-width: 900px) 220px, 270px"
              preload
            />
            {chips.map((c, i) => {
              const ChipIcon = c.icon;
              return (
                <div key={c.name} className={`tk-float tk-float--${i + 1}`} aria-hidden="true">
                  <span className={`tk-icon tk-icon--${c.tone}`}>
                    <ChipIcon width={18} height={18} />
                  </span>
                  <span className="tk-float__text">
                    <span className="tk-label">{c.name}</span>
                    <strong>{c.value}</strong>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The four trackers: tabs + real app screens */}
      <section className="tk-list-bg">
        <div className="wrap sec tk-list">
          <p className="eyebrow rv">{t.checkPage.featuresEyebrow}</p>
          <h2 className="h2 rv split">
            <SplitTitle text={tr.title} />
          </h2>
          <div className="rv">
            <TrackerShowcase t={tr} label={t.links.trackers} />
          </div>
        </div>
      </section>

      {/* Health timeline + share with the doctor */}
      <section className="why-bg">
        <div className="wrap sec why tk-share">
          <div className="why-media app-screen rv" data-parallax>
            <div className="blob app-screen__blob app-screen__blob--pink" aria-hidden="true" />
            <div className="blob app-screen__blob app-screen__blob--blue" aria-hidden="true" />
            <div className="tk-frame">
              <Image src={screenTimeline} alt={t.how.steps[3].screenAlt} sizes="(max-width: 900px) 230px, 260px" />
            </div>
            <div className="tk-sent" aria-hidden="true">
              <span className="tk-sent__doc">
                <FileTextIcon width={18} height={18} />
              </span>
              <strong>{k.share.sent}</strong>
              <span className="tk-sent__ok">
                <CheckIcon width={13} height={13} />
              </span>
            </div>
          </div>
          <div className="why-copy">
            <p className="eyebrow rv">{k.share.eyebrow}</p>
            <h2 className="h2 rv split">
              <SplitTitle text={k.share.title} />
            </h2>
            <p className="lead rv">{k.share.body}</p>
          </div>
        </div>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
