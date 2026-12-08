import Image from "next/image";
import Link from "next/link";
import AppStoreBadge from "@/components/AppStoreBadge";
import LangSwitch from "@/components/LangSwitch";
import { FacebookLogo, InstagramLogo, LinkedInLogo, XLogo } from "@/components/SocialIcons";
import { footerColumns, hrefFor, socialLinks } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import logo from "@/assets/lam-logo.png";

const socialIcons = { x: XLogo, facebook: FacebookLogo, instagram: InstagramLogo, linkedin: LinkedInLogo };

/** `path`: this page's path without the language prefix, so the language links stay on it. */
export default function Footer({ locale, t, path = "/" }: { locale: Locale; t: Dictionary; path?: string }) {
  const f = t.footer;
  const other: Locale = locale === "en" ? "fr" : "en";

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <div className="fgrid">
          <div className="footer-brand rv">
            <Image src={logo} alt={t.common.logoAlt} />
            <p className="small">{f.tagline}</p>
            <div>
              <AppStoreBadge t={t.common} />
            </div>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} className="fcol rv" aria-label={f[col.title]}>
              <p className="eyebrow">{f[col.title]}</p>
              {col.links.map((key) => (
                <a key={key} href={hrefFor(key, locale)}>
                  {t.links[key]}
                </a>
              ))}
              {col.title === "company" && (
                <Link href={localePath(other, path)} lang={other} hrefLang={other} scroll={false}>
                  {f.otherLanguage}
                </Link>
              )}
            </nav>
          ))}

          <div className="fcol rv">
            <p className="eyebrow">{f.offices}</p>
            {f.officeList.map((office) => (
              <p key={office} className="small">
                {office}
              </p>
            ))}
            <ul className="socials" role="list" aria-label={f.socialAria}>
              {socialLinks.map((s) => {
                const Icon = socialIcons[s.id];
                return (
                  <li key={s.id}>
                    <a href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noopener noreferrer">
                      <Icon width={20} height={20} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <hr className="hair" />

        <div className="footer-bottom">
          <span>{f.copyright}</span>
          <LangSwitch locale={locale} label={t.common.languageAria} path={path} />
        </div>
      </div>
    </footer>
  );
}
