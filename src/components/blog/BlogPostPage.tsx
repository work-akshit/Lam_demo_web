import type { Metadata } from "next";
import Image from "next/image";
import ClosingCta from "@/components/home/ClosingCta";
import LegalToc from "@/components/info/LegalToc";
import SiteShell from "@/components/SiteShell";
import { AlertIcon, ArrowRightIcon } from "@/components/icons";
import { hrefFor } from "@/data/site";
import { getPost, posts, type BlogBlock, type BlogPost } from "@/data/blog/posts";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import BlogCard, { PostMeta, TopicChip, TopicIcon } from "./BlogCard";
import "@/components/info/info.css";
import "./blog.css";

/** Every article, for generateStaticParams in the [post] routes. */
export const postParams = () => posts.map((p) => ({ post: p.slug }));

export function postMetadata(locale: Locale, slug: string): Metadata {
  const post = getPost(slug);
  if (!post) return {};
  const path = `/${post.slug}/`;
  // Live SEO title, with the brand added when it still fits in 60 characters (spec).
  const title = post.seoTitle.length + 6 <= 60 ? `${post.seoTitle} | LAM` : post.seoTitle;
  return {
    title,
    description: post.description,
    alternates: {
      canonical: locale === "en" ? path : `/fr${path}`,
      languages: { en: path, fr: `/fr${path}`, "x-default": path },
    },
    openGraph: { type: "article", title, description: post.description, publishedTime: post.date, images: [post.cover.src] },
  };
}

/** "1. Builds core muscular strength" -> "builds-core-muscular-strength" */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Internal links in the article text are written as "/path/"; French pages get "/fr/path/". */
const localizeLinks = (html: string, locale: Locale) =>
  locale === "en" ? html : html.replace(/href="\/(?!\/)/g, `href="${localePath(locale, "/")}`);

function Block({ b, id, locale }: { b: BlogBlock; id?: string; locale: Locale }) {
  switch (b.t) {
    case "h2":
    case "h3":
    case "h4": {
      const H = b.t;
      return (
        <H id={id} className={`blog-${b.t}`}>
          {b.text}
        </H>
      );
    }
    case "img":
      return (
        <figure className={`blog-figure blog-figure--${b.side}`}>
          <Image src={b.img} alt={b.alt} sizes="(max-width: 640px) 80vw, 300px" />
        </figure>
      );
    case "ul":
    case "ol": {
      const List = b.t;
      return <List className={`blog-list blog-list--${b.t}`} dangerouslySetInnerHTML={{ __html: localizeLinks(b.html, locale) }} />;
    }
    default:
      return <p dangerouslySetInnerHTML={{ __html: localizeLinks(b.html, locale) }} />;
  }
}

/** The next three articles after this one (wrapping round to the newest). */
const nextPosts = (post: BlogPost) => {
  const i = posts.indexOf(post);
  return [1, 2, 3].map((n) => posts[(i + n) % posts.length]);
};

export default function BlogPostPage({ locale, slug }: { locale: Locale; slug: string }) {
  const t = getDictionary(locale);
  const b = t.blogPage;
  const post = getPost(slug);
  if (!post) return null;
  const path = `/${post.slug}/`;

  // Section anchors (unique per article); the table of contents lists the h2s only, so it stays short.
  const seen = new Map<string, number>();
  const ids = post.blocks.map((bl) => {
    if (bl.t !== "h2" && bl.t !== "h3") return undefined;
    const base = slugify(bl.text);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  });
  const toc = post.blocks.flatMap((bl, i) => (bl.t === "h2" && ids[i] ? [{ id: ids[i] as string, text: bl.text, sub: false }] : []));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.modified,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: "Little Angel Medical" },
  };

  return (
    <SiteShell locale={locale} t={t} current="blog" path={path}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <article>
        <header className="blog-post-hero">
          <div className="wrap blog-post-hero__inner">
            <a className="blog-back" href={hrefFor("blog", locale)}>
              <ArrowRightIcon width={16} height={16} aria-hidden="true" />
              {b.back}
            </a>
            <TopicChip topic={post.topic} t={t} />
            <h1 className="h1 blog-post-hero__title" lang="en">
              {post.title}
            </h1>
            <PostMeta post={post} locale={locale} t={t} />
            {b.englishOnly && <p className="blog-note-lang small">{b.englishOnly}</p>}
          </div>
        </header>

        <div className="wrap blog-cover">
          <Image src={post.cover} alt={post.coverAlt} sizes="(max-width: 1200px) 100vw, 1152px" preload />
        </div>

        <div className="wrap blog-post">
          <LegalToc items={toc} label={b.toc} />
          <div className="blog-post__main">
            <div className="blog-body" lang="en">
              {post.blocks.map((bl, i) => (
                <Block key={i} b={bl} id={ids[i]} locale={locale} />
              ))}
            </div>

            <p className="blog-disclaimer">
              <AlertIcon width={20} height={20} aria-hidden="true" />
              <span>{b.note}</span>
            </p>

            <a className="blog-related" href={hrefFor(post.topic, locale)}>
              <TopicIcon topic={post.topic} size={48} />
              <span className="blog-related__text">
                <span className="eyebrow">{b.related}</span>
                <span className="blog-related__name">{t.links[post.topic]}</span>
              </span>
              <span className="blog-related__go">
                {b.relatedLink}
                <ArrowRightIcon width={16} height={16} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </article>

      <section className="blog-more-bg">
        <div className="wrap sec blog-more">
          <h2 className="h2 rv">{b.keepReading}</h2>
          <ul className="blog-grid" role="list">
            {nextPosts(post).map((p) => (
              <li key={p.slug} className="rv">
                <BlogCard post={p} locale={locale} t={t} as="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
