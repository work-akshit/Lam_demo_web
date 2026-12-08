import type { Metadata } from "next";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import SplitTitle from "@/components/motion/SplitTitle";
import { ArrowRightIcon, CheckIcon, CodeIcon, HeadsetIcon, VideoIcon } from "@/components/icons";
import { hrefFor, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { People, captureIcons } from "./Mockups";

export function partnerMetadata(locale: Locale, path: string, meta: { title: string; description: string }): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: locale === "en" ? path : `/fr${path}`,
      languages: { en: path, fr: `/fr${path}`, "x-default": path },
    },
  };
}

export type Solution = "nurse" | "virtual" | "api";

export const solutions: { key: Solution; link: LinkKey; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { key: "nurse", link: "partnersNurse", Icon: HeadsetIcon },
  { key: "virtual", link: "partnersVirtual", Icon: VideoIcon },
  { key: "api", link: "partnersApi", Icon: CodeIcon },
];

type Mock = Dictionary["partnersPages"]["mock"];

/** A small preview of each solution at the top of its card (decorative). */
function Preview({ kind, m }: { kind: Solution; m: Mock }) {
  if (kind === "nurse")
    return (
      <span className="pv pv--sms">
        <span className="pv-sms__from">{m.smsFrom}</span>
        <span className="pv-sms__bubble">
          {m.smsText}
          <span className="pv-sms__btn">{m.smsButton}</span>
        </span>
      </span>
    );
  if (kind === "virtual")
    return (
      <span className="pv pv--video">
        <span className="pv-video__screen">
          <People className="pv-video__people" />
          <span className="pv-video__live">
            <i className="p-live-dot" />
            {m.live}
          </span>
        </span>
        <span className="pv-video__panel">
          <span className="pv-chip">
            <Image src={captureIcons.heartRate} alt="" width={22} height={22} />
            112 <small>{m.bpm}</small>
          </span>
          <span className="pv-chip">
            <Image src={captureIcons.breathingRate} alt="" width={22} height={22} />
            26 <small>{m.perMin}</small>
          </span>
          <span className="pv-chip">
            <Image src={captureIcons.throat} alt="" width={22} height={22} />
            <CheckIcon className="pv-chip__ok" />
          </span>
        </span>
      </span>
    );
  return (
    <span className="pv pv--code">
      <span className="pv-code__line">
        <span className="p-json__k">&quot;heart_rate_bpm&quot;</span>: <span className="p-json__n">112</span>,
      </span>
      <span className="pv-code__line">
        <span className="p-json__k">&quot;breathing_rate_per_min&quot;</span>: <span className="p-json__n">26</span>,
      </span>
      <span className="pv-code__line">
        <span className="p-json__k">&quot;throat&quot;</span>: {"{ "}
        <span className="p-json__k">&quot;quality&quot;</span>: <span className="p-json__v">&quot;ok&quot;</span>
        {" }"}
      </span>
      <span className="pv-code__cursor" />
    </span>
  );
}

/** Who we work with (6a): one card per solution, linking to 6b–6d with its headline. */
export function SolutionCards({ locale, t, exclude }: { locale: Locale; t: Dictionary; exclude?: Solution }) {
  const p = t.partnersPages;
  const list = solutions.filter((s) => s.key !== exclude);
  return (
    <ul className={`p-cards p-cards--${list.length}`}>
      {list.map(({ key, link, Icon }, i) => (
        <li key={key} className="rv" style={{ ["--i" as string]: i }}>
          <a className="p-card p-solution" href={hrefFor(link, locale)} data-spot>
            <span className="p-solution__preview" aria-hidden="true">
              <Preview kind={key} m={p.mock} />
              <span className="p-solution__icon">
                <Icon />
              </span>
            </span>
            <h3 className="h3">{t.links[link]}</h3>
            <p>
              {p[key].title.text}
              {p[key].title.hl}
            </p>
            <span className="p-solution__more">
              {p.learnMore}
              <ArrowRightIcon />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Closing panel on every partner page except the form itself (6f headline + copy). */
export function PartnerClosing({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.partnersPages.closing;
  return (
    <section className="wrap sec p-closing-sec">
      <div className="p-closing rv">
        {/* the app's check icons, floating at the corners */}
        <span className="p-closing__icons" aria-hidden="true">
          <Image src={captureIcons.throat} alt="" width={72} height={72} />
          <Image src={captureIcons.heartRate} alt="" width={64} height={64} />
          <Image src={captureIcons.cough} alt="" width={60} height={60} />
          <Image src={captureIcons.breathingRate} alt="" width={56} height={56} />
        </span>
        {/* four small nodes on a 2px line: the pilot runs on the same flow */}
        <span className="p-closing__line" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <h2 className="h2 split">
          <SplitTitle text={c.title} />
        </h2>
        <p className="lead">{c.body}</p>
        <a className="btn" href={hrefFor("bookPilot", locale)}>
          {t.links.bookPilot}
        </a>
      </div>
    </section>
  );
}
