import type { Metadata } from "next";
import Image from "next/image";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { ArrowRightIcon, ChatIcon, HeadsetIcon, MailIcon, MapPinIcon } from "@/components/icons";
import { formEndpoints, hrefFor, infoEmail, supportHref, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import LeadForm from "./LeadForm";
import sidePhoto from "@/assets/contact/side.webp";
import "./info.css";

const PATH = "/contact/";
const FORM_ID = "contact-form";

export function contactMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).contactPage;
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
// Parents → support (the form until there is a support email), Partners → Book a pilot, Investors and media → info@.
const routes: { Icon: Icon; href: string | LinkKey; tone: string }[] = [
  { Icon: ChatIcon, href: supportHref || `#${FORM_ID}`, tone: "pink" },
  { Icon: HeadsetIcon, href: "bookPilot", tone: "blue" },
  { Icon: MailIcon, href: `mailto:${infoEmail}`, tone: "sand" },
];

const mapsHref = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contactPage;

  return (
    <SiteShell locale={locale} t={t} current="contact" path={PATH}>
      {/* Header + the three routes */}
      <section className="wrap contact-top">
        <div className="hero-copy info-hero__copy contact-top__copy">
          <p className="eyebrow">{c.hero.eyebrow}</p>
          <h1 className="h1">
            <SplitTitle text={c.hero.title.text} hl={c.hero.title.hl} />
          </h1>
          <p className="lead">{c.hero.lead}</p>
        </div>
        <ul className="contact-routes" role="list" aria-label={c.routesLabel}>
          {c.routes.map((route, i) => {
            const { Icon, tone } = routes[i];
            const href = routes[i].href === "bookPilot" ? hrefFor("bookPilot", locale) : routes[i].href;
            return (
              <li key={route.who} className="contact-route rv" style={{ "--rv-delay": `${i * 90}ms` } as CSSProperties}>
                <a className={`contact-route__link contact-route__link--${tone}`} href={href} data-spot>
                  <span className="contact-route__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="contact-route__text">
                    <span className="h3">{route.who}</span>
                    {route.what && <span className="contact-route__what">{route.what}</span>}
                  </span>
                  <span className="contact-route__action">
                    {route.action}
                    <ArrowRightIcon aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Form + side photo and offices */}
      <section className="faq-bg">
        <div className="wrap sec contact-main">
          <div id={FORM_ID} className="contact-form rv">
            <h2 className="h2">{c.form.title}</h2>
            <LeadForm
              t={t.forms}
              privacyHref={hrefFor("privacy", locale)}
              endpoint={formEndpoints.contact}
              email={infoEmail}
              subject={c.form.subject}
              submit={c.form.submit}
              fields={[
                { name: "name", label: c.form.fields.name, type: "text", required: true, autoComplete: "name" },
                { name: "email", label: c.form.fields.email, type: "email", required: true, autoComplete: "email" },
                {
                  name: "topic",
                  label: c.form.fields.topic,
                  type: "select",
                  required: true,
                  options: c.form.topics,
                  placeholder: c.form.fields.topicPlaceholder,
                  wide: true,
                },
                { name: "message", label: c.form.fields.message, type: "textarea", required: true },
              ]}
            />
          </div>

          <aside className="contact-side">
            <div className="contact-side__photo rv" data-parallax>
              <div className="blob blob--why" aria-hidden="true" />
              <Image
                className="img"
                src={sidePhoto}
                alt={c.photoAlt}
                sizes="(max-width: 900px) 100vw, 440px"
                style={{ objectPosition: "45% 40%" }}
              />
            </div>
            <div className="contact-offices rv">
              <h2 className="eyebrow">{c.officesTitle}</h2>
              {c.offices.map((office) => (
                <div key={office.city} className="contact-office">
                  <MapPinIcon className="contact-office__icon" aria-hidden="true" />
                  <div>
                    <p className="contact-office__city">{office.city}</p>
                    <p className="small">{office.address}</p>
                    <a className="tlink tlink--plain contact-office__map" href={mapsHref(office.address)} target="_blank" rel="noopener noreferrer">
                      {c.directions}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
