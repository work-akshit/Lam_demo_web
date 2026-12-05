"use client";

import { useEffect } from "react";

/** Keeps <html lang> in step with the page's language after client-side EN ⇄ FR switches. */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
