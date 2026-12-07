// All homepage copy in English. fr.ts must have exactly the same shape (TypeScript enforces it).
// Strings with {placeholders} are filled in by the component that uses them.

const en = {
  meta: {
    title: "Little Angel Medical — Your child is sick. Know what to do next.",
    description:
      "LAM uses your phone's camera and microphone to check your child's throat, head shape, cough and more, then helps guide your next step. For children 0–9, on iPhone.",
  },

  common: {
    logoAlt: "Little Angel Medical",
    homeAria: "Little Angel Medical home",
    appStoreAria: "Download LAM on the App Store",
    appStoreSmall: "Download on the",
    appStoreName: "App Store",
    languageAria: "Language",
    backToTop: "Back to top",
  },

  // Labels for every link; the hrefs live in src/data/site.ts.
  links: {
    home: "Home",
    app: "The App",
    checks: "Checks",
    throatCheck: "Throat Check",
    headCheck: "Head Check",
    coughCheck: "Cough Check",
    skinCheck: "Skin Check",
    vitalsCheck: "Vitals Check",
    about: "About",
    blog: "Blog",
    faq: "FAQ",
    ambassadors: "Ambassadors",
    contact: "Contact",
    partners: "For Partners",
    investors: "Investors",
    privacy: "Privacy Notice",
    terms: "Terms of Use",
  },

  header: {
    mainNavAria: "Main",
    mobileNavAria: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  hero: {
    title: { text: "Your child is sick. ", hl: "Know what to do next." },
    lead: "LAM uses your phone's camera and microphone to check your child's throat, head shape, cough and more, then gives you information to help guide your next step: what could be safely watched at home, and what may need a doctor.",
    // Line under the headline; the words cycle in one at a time: "LAM checks your child's throat".
    rotator: {
      prefix: "LAM checks your child's ",
      words: ["throat", "head shape", "cough", "skin", "vitals"],
      suffix: "",
    },
    howLink: "See how it works",
    note: "For children 0–9. Available on iPhone.",
    photoAlt: "Mother and baby smiling at the camera",
    phone: {
      title: "Throat Check result",
      child: "Emma, age 5 · today",
      alertTitle: "May be worth seeing a doctor for a strep test",
      alertBody: "Some signs in the throat image could fit strep. A test can confirm it.",
      label: "Worth noting",
      bullets: ["Red, swollen tonsils", "Fever, no cough reported"],
      button: "Share with your doctor",
      fineprint: "Guidance only. Not a diagnosis.",
    },
  },

  proof: {
    downloads: "Downloaded by 10,000+ families",
    builtBy: "Built by doctors, engineers and parents",
  },

  video: {
    title: "See LAM in action",
    intro: "A short look at how parents use LAM when their child is sick.",
    posterAlt: "Video poster: parents holding their baby",
    playAria: "Play the LAM parent explainer video",
    captions: "Captions available in English and French.",
    transcript: "Read the transcript",
  },

  how: {
    eyebrow: "How it works",
    title: { text: "From “is this normal?” to ", hl: "a clear next step" },
    stepsAria: "How LAM works, step by step",
    stepLabel: "Step {n}",
    steps: [
      {
        title: "Tell LIA what's going on.",
        body: "Answer a few quick questions about symptoms, like texting a pediatric nurse.",
        screenAlt: "LAM app: chatting with LIA about a child's symptoms",
        photoAlt: "Mother comforting her sick toddler on the sofa",
      },
      {
        title: "Do a guided check.",
        body: "The app walks you through a short video or recording, and lets you know if it sees or hears anything that may be worth checking into.",
        screenAlt: "LAM app: guided Throat Check with the camera",
        photoAlt: "Mother checking on her young daughter",
      },
      {
        title: "Get guidance on your next step.",
        body: "Information to help you decide between home care, calling your doctor, or getting seen. Share the results with your doctor in one tap.",
        screenAlt: "LAM app: Throat Check result with Explain my result button",
        photoAlt: "Parents and baby talking with a smiling doctor",
      },
      {
        title: "Keep a health timeline.",
        body: "Every sick episode is logged in your child's personalized health timeline, so it's simple to look back, spot trends and see how their health changes over time.",
        screenAlt: "LAM app: child's health timeline",
        photoAlt: "Mother, daughter and grandfather smiling, feeling better",
      },
    ],
  },

  checks: {
    title: { text: "Checks for the ", hl: "most common worries" },
    ribbonAria: "Checks in the LAM app",
    learnMore: "Learn more →",
    seeAll: "See all checks (Cough, Skin, Vitals) →",
    throat: {
      ages: "Ages 3–9",
      body: "Sore throat? Get information on whether it looks more like a common cold, or may be worth seeing a doctor for a strep test.",
      alt: "Mother hugging her toddler daughter",
    },
    head: {
      ages: "0–12 months",
      body: "Worried about a flat spot? Follow your baby's head shape week by week and see when it may be worth talking to a specialist.",
      alt: "Baby's hand holding a parent's thumb",
    },
  },

  why: {
    title: "Why parents use LAM",
    photoAlt: "Parents cuddling their baby",
    reasons: [
      {
        title: "Less guesswork in the middle of the night.",
        body: "Guidance on next steps when your child is sick and the clinic is closed.",
      },
      {
        title: "More than a symptom search.",
        body: "Google and chatbots can't look at your child. LAM checks the throat, head shape, cough and more, right on your phone.",
      },
      {
        title: "A health record that travels.",
        body: "Every check is saved in your child's health timeline, so your doctor can see the full picture.",
      },
      {
        title: "Built by doctors and parents.",
        body: "Developed by physicians, engineers and parents who know what those sick nights feel like.",
      },
    ],
  },

  testimonials: {
    title: "What parents say",
    listAria: "Parent reviews",
    dotsAria: "Choose a review",
    dotLabel: "Show review {n} of {total}",
    // TODO: replace with real, permissioned App Store reviews before launch.
    items: [
      { quote: "[Real, permissioned App Store review]", author: "[First name], [City]" },
      { quote: "[Real, permissioned App Store review]", author: "[First name], [City]" },
      { quote: "[Real, permissioned App Store review]", author: "[First name], [City]" },
    ],
  },

  privacy: {
    title: "Your child's data stays yours",
    body: "Your child's data is encrypted, never sold and never shared with advertisers. You can delete it anytime.",
    link: "Read our privacy approach",
  },

  cta: {
    title: { text: "Peace of mind, ", hl: "in your pocket." },
    partnersText: "Are you a nurse line, clinic or virtual care company?",
    partnersLink: "Visit For Partners",
    photoAlt: "Parents and their daughter smiling together, feeling better",
  },

  footer: {
    tagline: "Guidance for parents when their child is sick, for children 0–9.",
    explore: "Explore",
    company: "Company",
    offices: "Offices",
    officeList: [
      "Montréal — 1155 Rue Metcalfe, Suite 1588, Montréal, QC H3B 2V6",
      "Miami — 1395 Brickell Ave., Suite 800, Miami, FL 33131",
    ],
    socialAria: "Social media",
    otherLanguage: "Français",
    copyright: "© 2026 Little Angel Medical. All rights reserved.",
  },
};

export type Dictionary = typeof en;
export default en;
