import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import LeadForm from "@/components/info/LeadForm";
import { formEndpoints, hrefFor, pilotEmail } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ClinicianSummary } from "./Mockups";
import { partnerMetadata } from "./PartnerParts";
import "@/components/info/info.css";
import "./partners.css";

const PATH = "/partners/book-a-pilot/";

export const bookPilotMetadata = (locale: Locale) =>
  partnerMetadata(locale, PATH, getDictionary(locale).partnersPages.pilot.meta);

export default function BookPilotPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const p = t.partnersPages;
  const v = p.pilot;

  return (
    <SiteShell locale={locale} t={t} current="bookPilot" path={PATH} theme="partners">
      <section className="p-soft p-pilot-bg">
        <div className="wrap p-pilot">
          <div className="p-pilot__copy">
            <div className="p-pilot__intro">
              <p className="eyebrow">{t.links.partners}</p>
              <h1 className="h1">
                <SplitTitle text={v.title.text} hl={v.title.hl} />
              </h1>
              <p className="lead">{v.body}</p>
            </div>
            <div className="p-pilot__mock" role="img" aria-label={`${p.mock.summaryTitle} (${p.mock.demo})`}>
              <ClinicianSummary m={p.mock} />
            </div>
          </div>

          <div className="contact-form p-pilot__form">
            <h2 className="h2">{v.formTitle}</h2>
            <LeadForm
              t={t.forms}
              privacyHref={hrefFor("privacy", locale)}
              endpoint={formEndpoints.pilot}
              email={pilotEmail}
              subject={v.subject}
              submit={v.submit}
              fields={[
                { name: "name", label: v.fields.name, type: "text", required: true, autoComplete: "name" },
                { name: "email", label: v.fields.email, type: "email", required: true, autoComplete: "email" },
                { name: "organization", label: v.fields.organization, type: "text", required: true, autoComplete: "organization" },
                {
                  name: "type",
                  label: v.fields.type,
                  type: "select",
                  required: true,
                  options: v.types,
                  placeholder: v.fields.typePlaceholder,
                },
                { name: "country", label: v.fields.country, type: "text", required: true, autoComplete: "country-name" },
                { name: "volume", label: v.fields.volume, type: "text" },
                { name: "message", label: v.fields.message, type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
