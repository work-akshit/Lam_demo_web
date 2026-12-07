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

  // "The App" overview page (copy doc 3a, 3g, 3h; SEO from the design spec).
  appPage: {
    meta: {
      title: "The LAM App: Symptom Chat, Checks and Trackers",
      description:
        "A symptom chat, guided checks and a health timeline in one app, to help guide what could be watched at home and what may need a doctor.",
    },
    hero: {
      title: { text: "One app for the moments ", hl: "you're not sure." },
      lead: "The LAM app combines a symptom chat, guided phone checks and trackers for children 0–9. It provides guidance on what could potentially be safely watched at home, and what may be more concerning and worth seeing a doctor about. It is not a replacement for your doctor.",
      checksLink: "See the checks",
      photoAlt: "Father laughing as his toddler son hugs him from behind",
      screenAlt:
        "LAM app Health Check screen: a Full Wellness Check with a Start now button, then the list of checks: Vitals, Head, Cough, Skin and Throat",
    },
    checks: {
      eyebrow: "Checks",
      title: { text: "Five guided checks, ", hl: "all on your phone" },
      // Throat and Head use the home page's `checks` copy; these are the other three.
      cough: {
        ages: "Ages 0–9",
        body: "Record your child's cough and get guidance on whether it may need a doctor's attention.",
      },
      skin: {
        ages: "Ages 0–9",
        body: "Take a photo of a rash and get guidance on whether it may be worth having it looked at.",
      },
      vitals: {
        ages: "12 months and up",
        body: "Measure your child's heart rate and breathing rate with your phone's camera and light.",
      },
      photoAlts: {
        throat: "Father holding a tissue for his toddler in bed",
        head: "Father kissing his newborn baby's hand",
        cough: "Mother comforting her sleepy toddler on the sofa",
        skin: "Smiling toddler girl crawling on the floor",
        vitals: "Mother checking her young daughter's temperature",
      },
      note: "All checks provide information to help guide your next step. They do not diagnose.",
    },
    included: {
      title: "Also included",
      screenAlt:
        "LAM app home screen: a health timeline update, Check Health and Check Symptoms buttons, and the child's growth trackers for height, weight and head",
      items: [
        {
          name: "LIA triage chat",
          title: "Like texting a pediatric nurse, any time.",
          body: "LIA asks the questions a triage nurse would ask, based on your child's age and history, and gives you a clear next step. It works with every check to make the result more specific.",
          note: "LIA does not diagnose. In an emergency, call 911.",
        },
        {
          name: "Trackers",
          title: "Everything in one place.",
          body: "Growth, Milestones, Tummy Time and Medication trackers. Every check is saved automatically, so you can show your doctor how things changed.",
          note: "",
        },
        {
          name: "Health timeline",
          title: "Share with your doctor in one tap.",
          body: "Every sick episode is logged in your child's personalized health timeline, so it's simple to look back and spot trends. Send a summary to your doctor in one tap.",
          note: "",
        },
      ],
    },
  },

  // Check pages (copy doc 3b–3f: Dr. Lee's text, word for word; SEO from the design spec).
  // Shared labels first, then one entry per check, all with the same shape.
  checkPage: {
    howLink: "See how it works",
    stepsLabel: "Step {n}",
    featuresEyebrow: "In the app",
    conditionsEyebrow: "What it can help with",
    // FAQ copy (section 4b), used as the emergency box on every check page.
    emergency: {
      title: "What if it's an emergency?",
      body: "Call 911 or go to the nearest emergency room. Don't wait for an app.",
    },
  },
  checkPages: {
    head: {
      meta: {
        title: "Head Check for Babies 0–12 Months | LAM",
        description:
          "Follow your baby's head shape week by week from your phone, with repositioning and tummy time guidance.",
      },
      hero: {
        ages: "0–12 months",
        title: { text: "Complete ", hl: "Head Check" },
        lead: "Monitor your baby’s head shape development with confidence. Use our Head Check to get instant analysis and personalized guidance, right from your phone.",
        note: "For babies 0–12 months. Available on iPhone.",
        photoAlt: "Father kissing his newborn baby's hand",
        screenAlt:
          "LAM app: Head Check recording a short video from the top of the baby's head, with a head-shape outline to line it up",
      },
      created: {
        title: "We created Head Check for babies from 0 to 12 months of age",
        body: [
          "Use the LAM Child Health App to get peace of mind that your baby’s head is developing well with instant insights into their unique head shape development.",
          "We created Head Check to help you monitor head shape development over time. Since a baby’s head is soft and malleable in the first year of life, flat areas can develop during this period fairly quickly.",
        ],
        // From the "Early detection" paragraph below.
        stat: { value: "90%", label: "of head shape development occurs in the first year of life" },
      },
      how: {
        title: "How Head Check Works",
        body: [
          "Our technology captures a brief video from the top of the child’s head to instantly analyze head shape, delivering results in seconds. Head Check helps identify flat areas or abnormal development patterns (such as brachycephaly and scaphocephaly), provide severity measurements, and help with recommendations on what can be done.",
        ],
        // Shown as a chat bubble from LIA.
        lia: "If you have questions or specific information to add, you can further customize your assessment using our pediatric chatbot, LIA. It’s just like talking to a nurse.",
      },
      monitor: {
        title: "Measure and monitor baby head health",
        body: "Baby’s heads develop rapidly from 0 to 12 months of age. Parents can use Head Check to do a quick check-up every week, during tummy time or bath time!",
        steps: [
          {
            title: "Early detection is key: check baby head shape instantly",
            body: "During the first year of life, we recommend using Head Check on a weekly basis. Parents can check more frequently if they prefer, however we recommend waiting one week between head checks to be able to see more noticeable differences in development. Head checks beyond 12 months of age are not necessarily required as 90% of head shape development occurs in the first year of life.",
          },
          {
            title: "Personalized guidance: get feedback based on your baby’s specific needs",
            body: "Depending on the results of your initial assessment, you may be prompted to try specific exercises or contact a specialist in your area to address your baby’s unique needs.",
          },
          {
            title: "Easy, step-by-step exercises: prevention approaches recommended by qualified health professionals",
            body: "Simple repositioning exercises and adequate tummy time can help address head shape concerns.",
          },
        ],
      },
      track: {
        title: "Track your progress with simple monitoring",
        body: "Patented AI technology helps you monitor your baby’s head shape development right from your phone. Track head shape progress over time, easily and accurately. You can also use included trackers for:",
        list: [
          "One-tap tummy time tracking: it’s that easy!",
          "Head shape milestone tracking",
          "Growth chart tracking (height & weight)",
        ],
        screenAlt:
          "LAM app home screen with the child's growth trackers for height, weight and head",
      },
      features: {
        title: "Little Angel Head Check App Features",
        items: [
          "Instant baby head shape analysis",
          "Personalized guidance",
          "Easy, step-by-step exercises",
          "Communicate results with a local health care professional",
        ],
      },
      conditions: {
        title: "Quick head health assessments for multiple head shape issues",
        intro:
          "Head Check is a simple and easy way that parents can get a flat head syndrome assessment to help support their baby’s healthy head development.",
        items: [
          {
            name: "Torticollis",
            body: "An abnormal, asymmetrical head or neck position, where the head tilts to one side while the chin rotates to the other.",
          },
          {
            name: "Plagiocephaly",
            body: "A flat spot on one side or the back of a baby’s head, often called flat head syndrome, caused by consistent pressure on the soft skull from sleeping positions or tight neck muscles.",
          },
          {
            name: "Brachycephaly",
            body: "A wider, shorter infant head shape characterized by the flattening of the back of the skull, usually caused by prolonged pressure on the back of the head, such as from lying in one position.",
          },
          {
            name: "Scaphocephaly",
            body: "A long, narrow head shape resulting from the premature fusion of the sagittal suture.",
          },
        ],
      },
      closingPhotoAlt: "Mother and baby giggling together on the sofa",
    },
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
