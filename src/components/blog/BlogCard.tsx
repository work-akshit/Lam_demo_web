import Image, { type StaticImageData } from "next/image";
import type { ComponentType, SVGProps } from "react";
import { ArrowRightIcon, ChartIcon, ChatIcon, ClockIcon } from "@/components/icons";
import { type LinkKey } from "@/data/site";
import type { BlogPost } from "@/data/blog/posts";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import throat from "@/assets/icons/circle-throat.png";
import head from "@/assets/icons/circle-head.png";
import cough from "@/assets/icons/circle-cough.png";
import skin from "@/assets/icons/circle-skin.png";
import vitals from "@/assets/icons/circle-vitals.png";

export const postPath = (slug: string, locale: Locale) => localePath(locale, `/${slug}/`);

/** "2026-08-24" -> "August 24, 2026" / "24 août 2026" */
export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

// Topic icon: the app's round check icons, or a line icon for LIA and the trackers.
const checkIcons: Partial<Record<LinkKey, StaticImageData>> = {
  throatCheck: throat,
  headCheck: head,
  coughCheck: cough,
  skinCheck: skin,
  vitalsCheck: vitals,
};
const lineIcons: Partial<Record<LinkKey, ComponentType<SVGProps<SVGSVGElement>>>> = {
  lia: ChatIcon,
  trackers: ChartIcon,
};

export function TopicIcon({ topic, size = 20 }: { topic: LinkKey; size?: number }) {
  const img = checkIcons[topic];
  if (img) return <Image className="blog-topic__img" src={img} alt="" width={size} height={size} />;
  const Icon = lineIcons[topic];
  return Icon ? (
    <span className="blog-topic__ico" style={{ width: size, height: size }}>
      <Icon width={size * 0.6} height={size * 0.6} />
    </span>
  ) : null;
}

export function TopicChip({ topic, t }: { topic: LinkKey; t: Dictionary }) {
  return (
    <span className="blog-topic">
      <TopicIcon topic={topic} />
      {t.links[topic]}
    </span>
  );
}

export function PostMeta({ post, locale, t }: { post: BlogPost; locale: Locale; t: Dictionary }) {
  return (
    <p className="blog-meta">
      <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
      <span aria-hidden="true">·</span>
      <span className="blog-meta__read">
        <ClockIcon width={15} height={15} aria-hidden="true" />
        {t.blogPage.minutes.replace("{n}", String(post.minutes))}
      </span>
    </p>
  );
}

type Props = {
  post: BlogPost;
  locale: Locale;
  t: Dictionary;
  /** "feature": the large card at the top of the blog page. */
  variant?: "feature";
  /** Heading level inside the card (h2 in the grid, h3 under a "Keep reading" heading). */
  as?: "h2" | "h3";
  /** Preload the cover (first card on the page). */
  priority?: boolean;
};

/** One article: cover, topic, title, summary, date and reading time. The whole card is the link. */
export default function BlogCard({ post, locale, t, variant, as: Heading = "h2", priority }: Props) {
  const feature = variant === "feature";
  return (
    <a className={`blog-card${feature ? " blog-card--feature" : ""}`} href={postPath(post.slug, locale)} lang="en">
      <div className="blog-card__media">
        <Image
          src={post.cover}
          alt=""
          sizes={feature ? "(max-width: 900px) 100vw, 640px" : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 380px"}
          preload={priority}
        />
      </div>
      <div className="blog-card__body">
        {feature && <p className="eyebrow blog-card__eyebrow" lang={locale}>{t.blogPage.latest}</p>}
        <span lang={locale}>
          <TopicChip topic={post.topic} t={t} />
        </span>
        <Heading className={feature ? "h2 blog-card__title" : "h3 blog-card__title"}>{post.title}</Heading>
        <p className="blog-card__summary">{post.description}</p>
        <div className="blog-card__foot" lang={locale}>
          <PostMeta post={post} locale={locale} t={t} />
          <span className="blog-card__go" aria-hidden="true">
            <ArrowRightIcon width={18} height={18} />
          </span>
        </div>
      </div>
    </a>
  );
}
