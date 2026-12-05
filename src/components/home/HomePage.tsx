import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import VideoSection from "@/components/home/VideoSection";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedChecks from "@/components/home/FeaturedChecks";
import WhyParents from "@/components/home/WhyParents";
import Testimonials from "@/components/home/Testimonials";
import PrivacyPromise from "@/components/home/PrivacyPromise";
import ClosingCta from "@/components/home/ClosingCta";
import Footer from "@/components/home/Footer";
import BackToTop from "@/components/BackToTop";
import HtmlLang from "@/components/HtmlLang";
import RevealOnScroll from "@/components/RevealOnScroll";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "@/components/home/home.css";

const htmlLang: Record<Locale, string> = { en: "en", fr: "fr-CA" };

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
    <div className="home" lang={htmlLang[locale]}>
      <HtmlLang lang={htmlLang[locale]} />
      <Header locale={locale} t={t} />
      <main>
        <Hero t={t} />

        <div className="wrap rv">
          <hr className="hair" />
          <p className="proof">
            {t.proof.downloads}{" "}
            <span className="proof__dot" aria-hidden="true">
              ●
            </span>{" "}
            {t.proof.builtBy}
          </p>
          <hr className="hair" />
        </div>

        <VideoSection t={t} />
        <HowItWorks t={t.how} />
        <FeaturedChecks locale={locale} t={t} />
        <WhyParents t={t.why} />
        <Testimonials t={t.testimonials} />
        <PrivacyPromise t={t.privacy} />
        <ClosingCta locale={locale} t={t} />
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop label={t.common.backToTop} />
      <RevealOnScroll />
    </div>
  );
}
