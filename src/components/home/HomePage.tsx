import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import VideoSection from "@/components/home/VideoSection";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedChecks from "@/components/home/FeaturedChecks";
import WhyParents from "@/components/home/WhyParents";
import Testimonials from "@/components/home/Testimonials";
import PrivacyPromise from "@/components/home/PrivacyPromise";
import ClosingCta from "@/components/home/ClosingCta";
import ChecksRibbon from "@/components/home/ChecksRibbon";
import CountUpText from "@/components/motion/CountUpText";
import SiteShell from "@/components/SiteShell";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export function homeMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    // TODO: set metadataBase (in the root layout) to the production domain so these become absolute URLs.
    alternates: {
      canonical: locale === "en" ? "/" : "/fr/",
      languages: { en: "/", fr: "/fr/", "x-default": "/" },
    },
  };
}

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <SiteShell locale={locale} t={t} current="home" path="/">
      <Hero t={t} />

      <div className="wrap rv">
        <hr className="hair" />
        <p className="proof">
          <CountUpText text={t.proof.downloads} />{" "}
          <span className="proof__dot" aria-hidden="true">
            ●
          </span>{" "}
          {t.proof.builtBy}
        </p>
        <hr className="hair" />
      </div>
      <ChecksRibbon locale={locale} t={t} />

      <VideoSection t={t} />
      <HowItWorks t={t.how} />
      <FeaturedChecks locale={locale} t={t} />
      <WhyParents t={t.why} />
      <Testimonials t={t.testimonials} />
      <PrivacyPromise t={t.privacy} />
      <ClosingCta locale={locale} t={t} />
    </SiteShell>
  );
}
