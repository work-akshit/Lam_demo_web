import type { Metadata } from "next";
import Image from "next/image";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { CodeIcon, HeadsetIcon, PhoneCheckIcon, VideoIcon } from "@/components/icons";
import { formEndpoints, hrefFor, infoEmail } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import ChecksHub from "./ChecksHub";
import LeadForm from "./LeadForm";
import heroPhoto from "@/assets/investors/hero.webp";
import "./info.css";

const PATH = "/investors/";
const FORM_ID = "deck";

export function investorsMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).investorsPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: locale === "en" ? PATH : `/fr${PATH}`,
      languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH },
    },
  };
}

// Parents in the app, nurse lines, virtual care platforms, triage engines (an API).
const hubIcons = [PhoneCheckIcon, HeadsetIcon, VideoIcon, CodeIcon];

export default function InvestorsPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const v = t.investorsPage;

  return (
    <SiteShell locale={locale} t={t} current="investors" path={PATH}>
      {/* Header */}
      <section className="wrap info-hero">
        <div className="hero-copy info-hero__copy">
          <p className="eyebrow">{v.hero.eyebrow}</p>
          <h1 className="h1">
            <SplitTitle text={v.hero.title.text} hl={v.hero.title.hl} />
          </h1>
          <div className="hero-ctas">
            <a className="btn" href={`#${FORM_ID}`}>
              {v.hero.cta}
            </a>
          </div>
        </div>
        <div className="info-hero__art" data-parallax>
          <div className="blob blob--hero-pink" aria-hidden="true" />
          <div className="blob blob--hero-blue" aria-hidden="true" />
          <Image
            className="img info-hero__photo"
            src={heroPhoto}
            alt={v.hero.photoAlt}
            sizes="(max-width: 900px) 100vw, 540px"
            style={{ objectPosition: "50% 35%" }}
            preload
          />
        </div>
      </section>

      {/* What LAM is: the copy, drawn as the same checks used in four places */}
      <section className="wrap sec mission-going investors-what">
        <div className="mission-going__intro">
          <p className="lead rv investors-what__body">{v.body}</p>
        </div>
        <ChecksHub label={v.hub.label} stops={v.hub.stops.map((label, i) => ({ label, Icon: hubIcons[i] }))} />
      </section>

      {/* Deck request */}
      <section className="faq-bg">
        <div className="wrap sec investors-form">
          <div id={FORM_ID} className="contact-form rv">
            <h2 className="h2">{v.form.title}</h2>
            <LeadForm
              t={t.forms}
              privacyHref={hrefFor("privacy", locale)}
              endpoint={formEndpoints.investors}
              email={infoEmail}
              subject={v.form.subject}
              submit={v.form.submit}
              fields={[
                { name: "name", label: v.form.fields.name, type: "text", required: true, autoComplete: "name" },
                { name: "email", label: v.form.fields.email, type: "email", required: true, autoComplete: "email" },
                { name: "firm", label: v.form.fields.firm, type: "text", required: true, autoComplete: "organization", wide: true },
                { name: "message", label: v.form.fields.message, type: "textarea" },
              ]}
            />
          </div>
          <p className="small investors-form__note rv">
            {v.mediaNote}{" "}
            <a className="tlink tlink--plain" href={`mailto:${infoEmail}`}>
              {infoEmail}
            </a>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
