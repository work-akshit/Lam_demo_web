export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** English lives at "/", every other language under its own prefix ("/fr/"). Trailing slash matches next.config. */
export const localePath = (locale: Locale, path = "/") => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
};

/** Each language's name written in that language (used for the switcher's accessible names). */
export const languageNames: Record<Locale, string> = { en: "English", fr: "Français" };
