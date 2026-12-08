import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { ArrowRightIcon, HeadsetIcon, StethoscopeIcon, UsersIcon, VideoIcon } from "@/components/icons";
import { careersHref, hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import AboutTabs from "./AboutTabs";
import jamesLee from "@/assets/about/team/james-lee.webp";
import chiragRakholiya from "@/assets/about/team/chirag-rakholiya.webp";
import matthewToews from "@/assets/about/team/matthew-toews.webp";
import chadBitar from "@/assets/about/team/chad-bitar.webp";
import dominicLalli from "@/assets/about/team/dominic-lalli.webp";
import youssefTahiri from "@/assets/about/team/youssef-tahiri.webp";
import piotrDuma from "@/assets/about/team/piotr-duma.webp";
import catherineCharpentier from "@/assets/about/team/catherine-charpentier.webp";
import "./info.css";

const PATH = "/about/team/";

export function teamMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).teamPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: locale === "en" ? PATH : `/fr${PATH}`,
      languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH },
    },
  };
}

// Headshots in dictionary order (current site photos; the spec asks for new matching ones).
const teamPhotos: StaticImageData[] = [jamesLee, chiragRakholiya, matthewToews, chadBitar, dominicLalli];
const advisorPhotos: StaticImageData[] = [youssefTahiri, piotrDuma, catherineCharpentier];
// "Partner with us" card: nurse lines, virtual care, clinics (as on the Mission page)
const partnerStops = [HeadsetIcon, VideoIcon, StethoscopeIcon];

export default function TeamPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.teamPage;

  return (
    <SiteShell locale={locale} t={t} current="aboutTeam" path={PATH}>
      {/* Header */}
      <section className="wrap info-hero info-hero--plain">
        <div className="hero-copy info-hero__copy">
          <AboutTabs locale={locale} t={t} current="aboutTeam" />
          <h1 className="h1">
            <SplitTitle text={p.hero.title.text} hl={p.hero.title.hl} />
          </h1>
          <p className="lead">{p.hero.lead}</p>
        </div>
        {/* The five faces as a small overlapping row */}
        <ul className="team-faces" role="list" aria-hidden="true">
          {teamPhotos.map((photo, i) => (
            <li key={p.team[i].name} style={{ "--i": i } as CSSProperties}>
              <Image src={photo} alt="" sizes="88px" />
            </li>
          ))}
        </ul>
      </section>

      {/* Team */}
      <section className="wrap sec team-sec" aria-labelledby="team-title">
        {/* "Our team" is the page title just above, so this heading is for screen readers only */}
        <h2 id="team-title" className="sr-only">
          {p.teamTitle}
        </h2>
        <ul className="team-grid" role="list">
          {p.team.map((member, i) => (
            <li
              key={member.name}
              className={i % 2 ? "team-card team-card--blue rv" : "team-card rv"}
              data-spot
              style={{ "--rv-delay": `${(i % 3) * 90}ms` } as CSSProperties}
            >
              <span className="team-card__band" aria-hidden="true" />
              <div className="team-card__photo">
                <Image src={teamPhotos[i]} alt={`${p.photoAlt} ${member.name}`} sizes="132px" />
              </div>
              <h3 className="h3">{member.name}</h3>
              <p className="team-card__role">{member.role}</p>
              {/* The bio's ";"-separated parts as a short list (same words) */}
              <ul className="team-card__bio" role="list">
                {member.bio.split(/;\s*/).map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* Advisors */}
      <section className="why-bg" aria-labelledby="advisors-title">
        <div className="wrap sec team-advisors">
          <div className="team-advisors__head">
            <span className="team-advisors__icon" aria-hidden="true">
              <StethoscopeIcon />
            </span>
            <h2 id="advisors-title" className="h2 rv split">
              <SplitTitle text={p.advisorsTitle} />
            </h2>
          </div>
          <ul className="advisor-grid" role="list">
            {p.advisors.map((advisor, i) => (
              <li
                key={advisor.name}
                className="advisor-card rv"
                data-spot
                style={{ "--rv-delay": `${i * 90}ms` } as CSSProperties}
              >
                <Image
                  className="advisor-card__photo"
                  src={advisorPhotos[i]}
                  alt={`${p.photoAlt} ${advisor.name}`}
                  sizes="72px"
                />
                <div>
                  <h3 className="h3">{advisor.name}</h3>
                  <p className="team-card__role">{advisor.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA: Join our team · Partner with us */}
      <section className="wrap sec team-cta">
        <a className="team-cta__card team-cta__card--join rv" href={careersHref} data-spot>
          {/* the team, with an open seat */}
          <span className="team-cta__faces" aria-hidden="true">
            {teamPhotos.map((photo, i) => (
              <span key={i} className="team-cta__face" style={{ "--i": i } as CSSProperties}>
                <Image src={photo} alt="" sizes="56px" />
              </span>
            ))}
            <span className="team-cta__face team-cta__face--you" style={{ "--i": teamPhotos.length } as CSSProperties}>
              <UsersIcon />
            </span>
          </span>
          <span className="team-cta__foot">
            <span className="team-cta__label">{p.cta.join}</span>
            <span className="team-cta__go" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </span>
        </a>
        <a
          className="team-cta__card team-cta__card--partner rv"
          href={hrefFor("partners", locale)}
          data-spot
          style={{ "--rv-delay": "90ms" } as CSSProperties}
        >
          {/* where the checks go: nurse lines, virtual care, clinics (side by side, not a sequence) */}
          <span className="team-cta__route" aria-hidden="true">
            {partnerStops.map((Stop, i) => (
              <span key={i} className="team-cta__stop" style={{ "--i": i } as CSSProperties}>
                <Stop />
              </span>
            ))}
          </span>
          <span className="team-cta__foot">
            <span className="team-cta__label">{p.cta.partner}</span>
            <span className="team-cta__go" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </span>
        </a>
      </section>
    </SiteShell>
  );
}
