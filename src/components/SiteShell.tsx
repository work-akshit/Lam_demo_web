import type { ReactNode } from "react";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import StickyCta from "@/components/home/StickyCta";
import BackToTop from "@/components/BackToTop";
import HtmlLang from "@/components/HtmlLang";
import RevealOnScroll from "@/components/RevealOnScroll";
import ClickSpark from "@/components/motion/ClickSpark";
import PointerEffects from "@/components/motion/PointerEffects";
import type { LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import "@/components/home/home.css";

const htmlLang: Record<Locale, string> = { en: "en", fr: "fr-CA" };

type Props = {
  locale: Locale;
  t: Dictionary;
  /** Nav item to mark as the current page. */
  current: LinkKey;
  /** This page's path without the language prefix (e.g. "/app/"), for the EN | FR links. */
  path: string;
  children: ReactNode;
};

/**
 * Everything around a page's sections: header, footer, the sticky download bar,
 * back-to-top, and the page-wide motion (scroll reveals, pointer effects, click sparks,
 * reading progress). Sections inside reuse the shared class names from home.css.
 */
export default function SiteShell({ locale, t, current, path, children }: Props) {
  return (
    <div className="home" lang={htmlLang[locale]}>
      <HtmlLang lang={htmlLang[locale]} />
      {/* Reading progress along the top edge (CSS scroll timeline; hidden where unsupported) */}
      <div className="scroll-progress" aria-hidden="true" />
      <Header locale={locale} t={t} current={current} path={path} />
      <main>{children}</main>
      <Footer locale={locale} t={t} path={path} />
      <StickyCta t={t} />
      <BackToTop label={t.common.backToTop} />
      <RevealOnScroll />
      <PointerEffects />
      <ClickSpark />
    </div>
  );
}
