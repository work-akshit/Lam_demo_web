import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import ClosingCta from "@/components/home/ClosingCta";
import SplitTitle from "@/components/motion/SplitTitle";
import SiteShell from "@/components/SiteShell";
import { ArrowRightIcon } from "@/components/icons";
import { hrefFor, links } from "@/data/site";
import { posts } from "@/data/blog/posts";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Dictionary } from "@/i18n/get-dictionary";
import lamMark from "@/assets/lam-mark.webp";
import BlogCard from "./BlogCard";
import "./blog.css";

const PATH = links.blog;

export function blogMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).blogPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: locale === "en" ? PATH : `/fr${PATH}`,
      languages: { en: PATH, fr: `/fr${PATH}`, "x-default": PATH },
    },
  };
}

/** Last tile of the grid: a peek at a LIA chat (lines from the LIA page) and a link to it. */
function AskTile({ locale, t }: { locale: Locale; t: Dictionary }) {
  const a = t.blogPage.ask;
  const [, , , parent, lia] = t.liaPage.chat.messages;
  return (
    <a className="blog-ask" href={hrefFor("lia", locale)}>
      <span className="blog-ask__chat" aria-hidden="true">
        <span className="blog-ask__msg blog-ask__msg--parent">{parent.text}</span>
        <span className="blog-ask__row">
          <span className="blog-ask__avatar">
            <Image src={lamMark} alt="" sizes="32px" />
          </span>
          <span className="blog-ask__msg">{lia.text}</span>
        </span>
      </span>
      <span className="eyebrow">{a.eyebrow}</span>
      <span className="h3 blog-ask__title">{a.title}</span>
      <span className="blog-ask__body">{a.body}</span>
      <span className="blog-ask__link">
        {a.link}
        <ArrowRightIcon width={16} height={16} aria-hidden="true" />
      </span>
    </a>
  );
}

export default function BlogIndexPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.blogPage;
  const [latest, ...rest] = posts;

  return (
    <SiteShell locale={locale} t={t} current="blog" path={PATH}>
      <section className="blog-hero">
        <div className="wrap blog-hero__inner">
          <p className="eyebrow">{b.hero.eyebrow}</p>
          <h1 className="h1 split">
            <SplitTitle text={b.hero.title.text} hl={b.hero.title.hl} />
          </h1>
          <p className="lead blog-hero__lead">{b.hero.lead}</p>
          {b.englishOnly && <p className="blog-note-lang small">{b.englishOnly}</p>}
        </div>
      </section>

      <section className="wrap blog-index" aria-label={b.hero.eyebrow}>
        <div className="rv">
          <BlogCard post={latest} locale={locale} t={t} variant="feature" priority />
        </div>

        <h2 className="h2 blog-index__title rv">{b.more}</h2>
        <ul className="blog-grid" role="list">
          {rest.map((post, i) => (
            <li key={post.slug} className="rv" style={{ "--rv-delay": `${(i % 3) * 80}ms` } as CSSProperties}>
              <BlogCard post={post} locale={locale} t={t} as="h3" />
            </li>
          ))}
          {/* The tile fills whatever is left of the last row (3 columns on desktop, 2 on tablets) */}
          <li
            className="rv blog-grid__ask"
            data-span3={3 - (rest.length % 3)}
            data-span2={2 - (rest.length % 2)}
            style={{ "--rv-delay": `${(rest.length % 3) * 80}ms` } as CSSProperties}
          >
            <AskTile locale={locale} t={t} />
          </li>
        </ul>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
