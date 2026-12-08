import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import Image, { type StaticImageData } from "next/image";
import type { ComponentType, SVGProps } from "react";
import {
  CheckCircleIcon,
  ClockIcon,
  CodeIcon,
  FileTextIcon,
  HeadsetIcon,
  HomeIcon,
  LinkIcon,
  PhoneCheckIcon,
  SparkleIcon,
  StethoscopeIcon,
} from "@/components/icons";
import { hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ApiVisual, NurseVisual, VirtualVisual, captureIcons } from "./Mockups";
import { PartnerClosing, SolutionCards, partnerMetadata, solutions, type Solution } from "./PartnerParts";
import "@/components/info/info.css";
import "./partners.css";

/** Nurse triage lines (6b), Virtual care platforms (6c), Triage engines & API (6d): one template. */
export const solutionPaths: Record<Solution, string> = {
  nurse: "/partners/nurse-lines/",
  virtual: "/partners/virtual-care/",
  api: "/partners/triage-api/",
};

/** One visual per benefit, in copy-doc order: a line icon, or the app's 3D check icons. */
type BenefitArt = ComponentType<SVGProps<SVGSVGElement>> | StaticImageData[];
const { heartRate, breathingRate, cough, throat } = captureIcons;
const benefitArt: Record<Solution, BenefitArt[]> = {
  // less intake time · objective findings (HR, BR, cough, throat) · no app download · voice-only lines
  nurse: [ClockIcon, [heartRate, breathingRate, cough, throat], LinkIcon, HeadsetIcon],
  // decisions such as strep testing · fewer "come in" referrals · SDK or hosted link
  virtual: [[throat], HomeIcon, CodeIcon],
  // capture screens · quality checks · AI analysis · JSON output · documentation
  api: [PhoneCheckIcon, CheckCircleIcon, SparkleIcon, CodeIcon, FileTextIcon],
};

function BenefitVisual({ art, tone }: { art: BenefitArt; tone: "blue" | "pink" }) {
  if (Array.isArray(art))
    return (
      <span className={`p-benefit__art p-benefit__art--${tone} p-benefit__art--icons`} aria-hidden="true">
        {art.map((src, i) => (
          <Image key={i} src={src} alt="" width={34} height={34} />
        ))}
      </span>
    );
  const Icon = art;
  return (
    <span className={`p-benefit__art p-benefit__art--${tone}`} aria-hidden="true">
      <Icon />
    </span>
  );
}

export const solutionMetadata = (locale: Locale, kind: Solution) =>
  partnerMetadata(locale, solutionPaths[kind], getDictionary(locale).partnersPages[kind].meta);

export default function SolutionPage({ locale, kind }: { locale: Locale; kind: Solution }) {
  const t = getDictionary(locale);
  const p = t.partnersPages;
  const s = p[kind];
  const { link } = solutions.find((x) => x.key === kind)!;
  // 6b/6c list "Benefits"; 6d lists what the API "Includes"
  const list = "benefits" in s ? { title: p.benefitsTitle, items: s.benefits } : { title: s.includesTitle, items: s.includes };

  return (
    <SiteShell locale={locale} t={t} current={link} path={solutionPaths[kind]} theme="partners">
      <section className="wrap info-hero p-hero">
        <div className="hero-copy info-hero__copy">
          <p className="eyebrow">{t.links[link]}</p>
          <h1 className="h1">
            <SplitTitle text={s.title.text} hl={s.title.hl} />
          </h1>
          <p className="lead">{s.body}</p>
          <div className="hero-ctas">
            <a className="btn" href={hrefFor("bookPilot", locale)}>
              {s.cta}
            </a>
            <a className="btn btn--ghost" href={hrefFor("partnersHow", locale)}>
              {p.home.hero.how}
            </a>
          </div>
        </div>
        <div className="p-hero__art">
          {kind === "nurse" && <NurseVisual m={p.mock} label={p.nurse.flowLabel} />}
          {kind === "virtual" && <VirtualVisual m={p.mock} label={p.virtual.visualLabel} />}
          {kind === "api" && <ApiVisual m={p.mock} label={p.api.visualLabel} />}
        </div>
      </section>

      <section className="p-soft">
        <div className="wrap sec p-benefits">
          <h2 className="h2 rv split">
            <SplitTitle text={list.title} />
          </h2>
          <ul className={`p-benefit-list p-benefit-list--${list.items.length}`}>
            {list.items.map((item, i) => (
              <li key={item} className="p-card p-benefit rv" style={{ ["--i" as string]: i }} data-spot>
                <span className="p-benefit__top">
                  <BenefitVisual art={benefitArt[kind][i]} tone={i % 2 ? "pink" : "blue"} />
                  <span className="p-benefit__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <p>{item}</p>
                <span className="p-benefit__bar" aria-hidden="true" />
              </li>
            ))}
          </ul>

          {kind === "nurse" && (
            <aside className="p-note rv">
              <span className="p-note__icon" aria-hidden="true">
                <StethoscopeIcon />
              </span>
              <div>
                <h3 className="p-note__title">{p.nurse.note.title}</h3>
                <p>{p.nurse.note.body}</p>
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* The other two solutions */}
      <section className="wrap sec p-who p-who--more">
        <h2 className="h2 rv split">
          <SplitTitle text={p.home.who.title} />
        </h2>
        <SolutionCards locale={locale} t={t} exclude={kind} />
      </section>

      <PartnerClosing locale={locale} t={t} />
    </SiteShell>
  );
}
