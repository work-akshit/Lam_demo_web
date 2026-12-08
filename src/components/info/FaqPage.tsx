import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import ClosingCta from "@/components/home/ClosingCta";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { AlertIcon, ChatIcon, LockIcon, PhoneCheckIcon } from "@/components/icons";
import { hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import banner from "@/assets/faq/banner.webp";
import "./info.css";

const PATH = "/faq/";

export function faqMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).faqPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: locale === "en" ? PATH : `/fr${PATH}`,
      languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH },
    },
  };
}

// One icon per question group, in dictionary order.
const groupIcons = [PhoneCheckIcon, LockIcon];

export default function FaqPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const f = t.faqPage;
  const emergency = t.checkPage.emergency;

  // FAQPage structured data (every question on the page, emergency included)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...f.groups.flatMap((g) => g.items), { q: emergency.title, a: emergency.body }].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <SiteShell locale={locale} t={t} current="faq" path={PATH}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Header: small banner (spec: "Small banner only") */}
      <section className="wrap info-hero">
        <div className="hero-copy info-hero__copy">
          <p className="eyebrow">{f.hero.eyebrow}</p>
          <h1 className="h1">
            <SplitTitle text={f.hero.title.text} hl={f.hero.title.hl} />
          </h1>
          <p className="lead">{f.hero.lead}</p>
        </div>
        <div className="info-hero__art" data-parallax>
          <div className="blob blob--hero-pink" aria-hidden="true" />
          <div className="blob blob--hero-blue" aria-hidden="true" />
          <Image
            className="img info-hero__photo"
            src={banner}
            alt={f.hero.photoAlt}
            sizes="(max-width: 900px) 100vw, 540px"
            style={{ objectPosition: "55% 40%" }}
            preload
          />
          {/* A question bubble floating on the photo */}
          <span className="faq-bubble" aria-hidden="true">
            <ChatIcon />
            <span className="faq-bubble__dots">
              <span />
              <span />
              <span />
            </span>
          </span>
        </div>
      </section>

      <section className="faq-bg">
        <div className="wrap sec faq">
          {/* Topics (sticky on desktop) */}
          <aside className="faq__aside">
            <nav className="faq-topics" aria-label={f.topicsLabel}>
              <p className="eyebrow">{f.topicsLabel}</p>
              <ul role="list">
                {f.groups.map((g, i) => {
                  const Icon = groupIcons[i];
                  return (
                    <li key={g.id}>
                      <a href={`#${g.id}`}>
                        <Icon className="faq-topics__icon" />
                        <span>{g.title}</span>
                        <span className="faq-topics__count">{g.items.length}</span>
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a href="#safety">
                    <AlertIcon className="faq-topics__icon faq-topics__icon--alert" />
                    <span>{f.safetyTitle}</span>
                    <span className="faq-topics__count">1</span>
                  </a>
                </li>
              </ul>
            </nav>
            <div className="faq-still">
              <p className="faq-still__title">{f.stillTitle}</p>
              <a className="tlink" href={hrefFor("contact", locale)}>
                {t.links.contact}
              </a>
            </div>
          </aside>

          <div className="faq__groups">
            {f.groups.map((g, gi) => {
              const Icon = groupIcons[gi];
              return (
                <section key={g.id} id={g.id} className="faq-group" aria-labelledby={`${g.id}-title`}>
                  <h2 id={`${g.id}-title`} className="h2 faq-group__title rv">
                    <span className="faq-group__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    {g.title}
                  </h2>
                  <div className="faq-list">
                    {g.items.map((item, i) => (
                      // Native <details>: works without JS and with the keyboard. First question open (spec).
                      <details
                        key={item.q}
                        className="faq-item rv"
                        open={gi === 0 && i === 0}
                        style={{ "--rv-delay": `${Math.min(i, 4) * 60}ms` } as CSSProperties}
                      >
                        <summary className="faq-item__q">
                          <span>{item.q}</span>
                          <span className="faq-item__pm" aria-hidden="true" />
                        </summary>
                        <div className="faq-item__a">
                          <p>{item.a}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Safety: the one question is the emergency box, always open */}
            <section id="safety" className="faq-group" aria-labelledby="safety-title">
              <h2 id="safety-title" className="h2 faq-group__title rv">
                <span className="faq-group__icon faq-group__icon--alert" aria-hidden="true">
                  <AlertIcon />
                </span>
                {f.safetyTitle}
              </h2>
              <div className="check-emergency faq-emergency rv" role="note">
                <AlertIcon className="check-emergency__icon" />
                <div>
                  <p className="check-emergency__title">{emergency.title}</p>
                  <p>{emergency.body}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
