import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { CodeIcon, FileTextIcon, LinkIcon, PhoneCheckIcon, SparkleIcon } from "@/components/icons";
import { hrefFor } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ClinicianSummary, FlowDiagram } from "./Mockups";
import { PartnerClosing, partnerMetadata } from "./PartnerParts";
import "@/components/info/info.css";
import "./partners.css";

const PATH = "/partners/how-it-works/";

export const howItWorksMetadata = (locale: Locale) =>
  partnerMetadata(locale, PATH, getDictionary(locale).partnersPages.how.meta);

// Trigger (a link), Capture (the parent's phone), Analyze (AI), Deliver (the summary)
const stepIcons = [LinkIcon, PhoneCheckIcon, SparkleIcon, FileTextIcon];
// Hosted exam link, iOS/Android SDK, REST API
const formatIcons = [LinkIcon, PhoneCheckIcon, CodeIcon];

export default function HowItWorksPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.partnersPages;
  const h = p.how;

  return (
    <SiteShell locale={locale} t={t} current="partnersHow" path={PATH} theme="partners">
      <section className="wrap info-hero info-hero--plain p-hero p-hero--plain">
        <div className="hero-copy info-hero__copy">
          <p className="eyebrow">{t.links.partners}</p>
          <h1 className="h1">
            <SplitTitle text={h.title.text} hl={h.title.hl} />
          </h1>
        </div>
      </section>

      {/* 4-step diagram: Trigger → Capture → Analyze → Deliver */}
      <section className="wrap p-steps">
        <FlowDiagram label={h.stepsLabel} steps={h.steps} icons={stepIcons} />
      </section>

      {/* Formats */}
      <section className="p-soft">
        <div className="wrap sec p-formats">
        <h2 className="h2 rv split">
          <SplitTitle text={h.formatsTitle} />
        </h2>
        <ul className="p-cards p-cards--3">
          {h.formats.map((f, i) => {
            const Icon = formatIcons[i];
            return (
              <li key={f.title} className="p-card p-format rv" style={{ ["--i" as string]: i }} data-spot>
                <span className="p-solution__icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3 className="h3">{f.title}</h3>
                {f.body && <p>{f.body}</p>}
              </li>
            );
          })}
        </ul>
        </div>
      </section>

      {/* Sample clinician summary + pricing line */}
      <section className="wrap sec p-sample">
          <h2 className="h2 rv split">
            <SplitTitle text={h.sampleTitle} />
          </h2>
          <div className="p-sample__stage rv" role="img" aria-label={`${p.mock.summaryTitle} (${p.mock.demo})`}>
            <ClinicianSummary m={p.mock} />
          </div>
          <p className="p-sample__pricing rv">
            {h.pricing}{" "}
            <a className="tlink" href={hrefFor("bookPilot", locale)}>
              {t.links.bookPilot}
            </a>
          </p>
      </section>

      <PartnerClosing locale={locale} t={t} />
    </SiteShell>
  );
}
