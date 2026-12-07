import Link from "next/link";
import { languageNames, localePath, locales, type Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  label: string;
  className?: string;
  /** Current page's path without the language prefix (e.g. "/app/"); defaults to home. */
  path?: string;
};

/**
 * "EN | FR". The current language is bold; the other is a client-side link to the
 * same page in that language. scroll={false} keeps the reader where they were.
 */
export default function LangSwitch({ locale, label, className = "", path = "/" }: Props) {
  return (
    <span className={`lang ${className}`.trim()} role="group" aria-label={label}>
      {locales.map((l, i) => (
        <span key={l}>
          {i > 0 && " | "}
          {l === locale ? (
            <b aria-current="true" title={languageNames[l]}>
              {l.toUpperCase()}
            </b>
          ) : (
            <Link href={localePath(l, path)} lang={l} hrefLang={l} scroll={false} aria-label={languageNames[l]}>
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </span>
  );
}
