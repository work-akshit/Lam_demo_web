// Central place for every link on the site. Labels are translated in src/i18n/dictionaries.
// Inner pages are not built yet, so most hrefs are "#" placeholders:
// replace them here once the routes / real URLs exist.

import { localePath, type Locale } from "@/i18n/config";

export const APP_STORE_URL = "https://apps.apple.com/us/app/lam-child-health-monitoring/id1599803301";

export const links = {
  home: "/",
  app: "/app/",
  lia: "/app/lia/",
  trackers: "/app/trackers/",
  checks: "/app/#checks", // the five checks on The App page (the menu item itself is a dropdown)
  throatCheck: "/checks/throat/",
  headCheck: "/checks/head/",
  coughCheck: "/checks/cough/",
  skinCheck: "/checks/skin/",
  vitalsCheck: "/checks/vitals/",
  about: "/about/mission/",
  aboutMission: "/about/mission/",
  aboutTeam: "/about/team/",
  blog: "/our-blog/", // same address as the live blog (copy doc 8a); articles keep theirs too: /<slug>/
  faq: "/faq/",
  ambassadors: "https://ambassadors.littleangelmedical.com/",
  contact: "/contact/",
  partners: "/partners/",
  partnersSolutions: "/partners/#solutions",
  partnersNurse: "/partners/nurse-lines/",
  partnersVirtual: "/partners/virtual-care/",
  partnersApi: "/partners/triage-api/",
  partnersHow: "/partners/how-it-works/",
  bookPilot: "/partners/book-a-pilot/",
  investors: "/investors/",
  privacy: "/privacy/",
  terms: "/terms/",
} as const;

export type LinkKey = keyof typeof links;

/** Internal pages get the language prefix ("/fr/..."); "#" placeholders and external URLs don't. */
export const hrefFor = (key: LinkKey, locale: Locale) => {
  const href = links[key];
  return href.startsWith("/") ? localePath(locale, href) : href;
};

export const checkLinks: LinkKey[] = ["throatCheck", "headCheck", "coughCheck", "skinCheck", "vitalsCheck"];

export const mainNav: { key: LinkKey; children?: LinkKey[] }[] = [
  { key: "home" },
  { key: "app" },
  { key: "checks", children: checkLinks },
  { key: "about", children: ["aboutMission", "aboutTeam"] },
  { key: "blog" },
  { key: "faq" },
  { key: "ambassadors" },
  { key: "contact" },
];

/** For Partners tab: its own sub-nav (spec: Solutions · How it works · Book a pilot, plus "Back to parents"). */
export const partnerNav: { key: LinkKey; children?: LinkKey[] }[] = [
  { key: "partnersSolutions", children: ["partnersNurse", "partnersVirtual", "partnersApi"] },
  { key: "partnersHow" },
  { key: "bookPilot" },
];

/** Footer columns; the Company column also ends with a link to the other language. */
export const footerColumns: { title: "explore" | "company"; links: LinkKey[] }[] = [
  { title: "explore", links: ["app", "checks", "ambassadors", "blog", "faq"] },
  { title: "company", links: ["investors", "partners", "contact", "privacy", "terms"] },
];

export const transcriptHref = "#";
export const careersHref = "#"; // TODO: careers email (copy doc 5c: "Join our team [careers email]")

// Contact + Investors (copy doc 7a/7b).
export const infoEmail = "info@littleangelmedical.com"; // investors and media
export const pilotEmail = infoEmail; // TODO: the BD lead address (copy doc 6f: "Routes to: [BD lead email]")
export const supportHref = ""; // TODO: "mailto:<support email>" (copy doc 7b: "[support email]"); empty = send parents to the contact form
/**
 * Where each form posts (a form service URL that accepts JSON, e.g. Formspree, Basin, Netlify).
 * TODO: the spec routes these to separate inboxes [emails to confirm]. While empty, the form opens
 * the visitor's email app with the message filled in, addressed to `infoEmail`.
 */
export const formEndpoints = { contact: "", investors: "", pilot: "" } as const;
export const privacyApproachHref = "#";

// The icon for each network is picked in Footer.tsx by `id`.
export const socialLinks = [
  { id: "x", label: "X", href: "https://x.com/littleangelmed" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/LittleAngelMedical/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/littleangelmedical/" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/little-angel-medical" },
] as const;
