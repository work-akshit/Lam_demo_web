import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import { FileTextIcon } from "@/components/icons";
import { hrefFor, infoEmail } from "@/data/site";
import { privacy } from "@/data/legal/privacy";
import { terms } from "@/data/legal/terms";
import type { LegalBlock, LegalDoc } from "@/data/legal/types";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import LegalToc from "./LegalToc";
import "./info.css";

type DocKey = "privacy" | "terms";
const docs: Record<DocKey, LegalDoc> = { privacy, terms };
const paths: Record<DocKey, string> = { privacy: "/privacy/", terms: "/terms/" };

export function legalMetadata(locale: Locale, doc: DocKey): Metadata {
  const t = getDictionary(locale).legalPages[doc];
  const path = paths[doc];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: locale === "en" ? path : `/fr${path}`,
      languages: { en: path, fr: `/fr${path}`, "x-default": path },
    },
  };
}

/** "1. License Grant." -> "license-grant" (stable anchor for each section). */
const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Turns the addresses written in the legal text into links: the contact email,
 * the old site's Terms / Privacy addresses (now these pages) and the ad opt-out site.
 * The wording itself is left exactly as written.
 */
function linkify(text: string, locale: Locale): ReactNode[] {
  const re = /(?:https?:\/\/)?littleangelmedical\.com\/(terms|privacy-2)\/?|info@littleangelmedical\.com|www\.aboutads\.info\/choices/g;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const s = m[0];
    const href = m[1]
      ? hrefFor(m[1] === "terms" ? "terms" : "privacy", locale)
      : s.includes("@")
        ? `mailto:${infoEmail}`
        : `https://${s}`;
    const external = href.startsWith("https://");
    out.push(
      <a key={i} className="legal-link" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {s}
      </a>,
    );
    last = i + s.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ b, locale, id }: { b: LegalBlock; locale: Locale; id?: string }) {
  switch (b.type) {
    case "h2":
      return (
        <h2 id={id} className="legal-h2">
          {b.text}
        </h2>
      );
    case "h3":
      return (
        <h3 id={id} className="legal-h3">
          {b.text}
        </h3>
      );
    case "ul":
    case "ol": {
      const List = b.type;
      return (
        <List className={`legal-list legal-list--${b.type}`}>
          {b.items.map((it) => (
            <li key={it}>{linkify(it, locale)}</li>
          ))}
        </List>
      );
    }
    default:
      return <p>{linkify(b.text, locale)}</p>;
  }
}

export default function LegalPage({ locale, doc }: { locale: Locale; doc: DocKey }) {
  const t = getDictionary(locale);
  const l = t.legalPages;
  const d = docs[doc];
  const other: DocKey = doc === "privacy" ? "terms" : "privacy";

  // Section anchors (headings), used by the table of contents.
  const ids = d.blocks.map((b) => (b.type === "h2" || b.type === "h3" ? slug(b.text) : undefined));
  const toc = d.blocks.flatMap((b, i) =>
    (b.type === "h2" || b.type === "h3") && ids[i] ? [{ id: ids[i] as string, text: b.text, sub: b.type === "h3" }] : [],
  );

  return (
    <SiteShell locale={locale} t={t} current={doc} path={paths[doc]}>
      <section className="legal-hero">
        <div className="wrap legal-hero__inner">
          <p className="eyebrow">{l.eyebrow}</p>
          <h1 className="h1" lang="en">
            {d.title}
          </h1>
          <div className="legal-hero__meta">
            <span className="legal-chip" lang="en">
              <FileTextIcon width={16} height={16} aria-hidden="true" />
              {d.effective}
            </span>
            <a className="tlink" href={hrefFor(other, locale)}>
              {l.seeAlso}: {t.links[other]}
            </a>
          </div>
          {l.englishOnly && <p className="legal-hero__note small">{l.englishOnly}</p>}
        </div>
      </section>

      <div className="wrap sec legal">
        <LegalToc items={toc} label={l.toc} />
        <article className="legal-body" lang="en">
          {d.blocks.map((b, i) => (
            <Fragment key={i}>
              <Block b={b} locale={locale} id={ids[i]} />
            </Fragment>
          ))}
        </article>
      </div>
    </SiteShell>
  );
}
