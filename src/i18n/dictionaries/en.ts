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
    lia: "LIA, triage chat",
    trackers: "Trackers",
    checks: "Checks",
    throatCheck: "Throat Check",
    headCheck: "Head Check",
    coughCheck: "Cough Check",
    skinCheck: "Skin Check",
    vitalsCheck: "Vitals Check",
    about: "About",
    aboutMission: "Mission",
    aboutTeam: "Team & advisors",
    blog: "Blog",
    faq: "FAQ",
    ambassadors: "Ambassadors",
    contact: "Contact",
    partners: "For Partners",
    partnersSolutions: "Solutions",
    partnersNurse: "Nurse triage lines",
    partnersVirtual: "Virtual care platforms",
    partnersApi: "Triage engines & API",
    partnersHow: "How it works",
    bookPilot: "Book a pilot",
    investors: "Investors",
    privacy: "Privacy Notice",
    terms: "Terms of Use",
  },

  header: {
    mainNavAria: "Main",
    mobileNavAria: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    partnersNavAria: "For Partners",
    backToParents: "Back to parents",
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
        screenAlt: "LAM app: LIA asking which symptoms you are noticing, with Cough and Vomiting selected",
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

  // LIA, triage chat (copy doc 3g, word for word; the chat in the phone is a demo conversation).
  liaPage: {
    meta: {
      title: "LIA Triage Chat for Parents | LAM",
      description:
        "LIA asks the questions a triage nurse would ask, based on your child's age and history, and gives you a clear next step.",
    },
    hero: {
      eyebrow: "LIA, triage chat",
      title: { text: "Like texting a pediatric nurse, ", hl: "any time." },
      lead: "LIA asks the questions a triage nurse would ask, based on your child's age and history, and gives you a clear next step.",
      note: "LIA does not diagnose. In an emergency, call 911.",
    },
    chat: {
      aria: "Example of a chat with LIA",
      name: "LIA",
      messages: [
        { from: "lia", text: "Hi, I'm LIA. How's Olivia feeling today?" },
        { from: "parent", text: "Not feeling too well…" },
        { from: "lia", text: "Got it. Tell me what you've noticed." },
        { from: "parent", text: "She has a fever and a sore throat." },
        { from: "lia", text: "Thanks. A Throat Check could help guide your next step." },
      ],
      action: "Start Throat Check",
      input: "Ask LIA something",
    },
    checks: {
      title: "It works with every check to make the result more specific.",
    },
  },

  // Trackers (copy doc 3h; the four tracker screens are real app captures).
  trackersPage: {
    meta: {
      title: "Growth, Milestone and Medication Trackers | LAM",
      description:
        "Growth, Milestones, Tummy Time and Medication trackers. Every check is saved automatically, so you can show your doctor how things changed.",
    },
    hero: {
      eyebrow: "Trackers",
      title: { text: "Everything ", hl: "in one place." },
      lead: "Growth, Milestones, Tummy Time and Medication trackers. Every check is saved automatically, so you can show your doctor how things changed.",
    },
    chips: {
      milestones: "First steps",
      tummy: "15 min today",
      medication: "Next dose 8:00 PM",
    },
    trackers: {
      title: "Growth, Milestones, Tummy Time, Medication.",
      growth: {
        name: "Growth",
        caption: "Height, weight and head size charts, with a log of every measurement.",
        screenAlt: "LAM app Growth tracker: a height chart from birth with percentile curves, and the height growth log",
      },
      milestones: {
        name: "Milestones",
        caption: "Milestones for each age, checked off as your child reaches them.",
        screenAlt: "LAM app Milestones tracker: progress for each age, with cognitive skills checked off",
      },
      tummy: {
        name: "Tummy Time",
        caption: "A session timer and a daily chart of tummy time minutes.",
        screenAlt: "LAM app Tummy Time tracker: a session timer and a daily chart of tummy time minutes",
      },
      medication: {
        name: "Medication",
        caption: "Each day's doses and times, checked off when given.",
        screenAlt: "LAM app Med Tracker: the day's doses with their times, checked off when given, and a monthly calendar",
      },
    },
    share: {
      eyebrow: "Health timeline",
      title: "Send a summary to your doctor in one tap.",
      body: "Every sick episode is logged in your child's personalized health timeline, so it's simple to look back and spot trends.",
      sent: "Summary sent",
    },
  },

  // Privacy Notice + Terms of Use: the page around the legal text (the text itself is in src/data/legal, word for word).
  // Blog (our wording: the copy doc keeps the articles as they are and gives no page headline).
  blogPage: {
    meta: {
      title: "Blog: Child Health Guides for Parents | LAM",
      description:
        "Simple guides for parents on common childhood symptoms, baby milestones and what to do next, from the team behind the LAM app.",
    },
    hero: {
      eyebrow: "Blog",
      title: { text: "Clear answers for ", hl: "curious parents" },
      lead: "Practical guides on common symptoms, baby milestones and knowing what to do next. Written for parents, by the team behind LAM.",
    },
    englishOnly: "",
    latest: "Latest article",
    more: "More articles",
    read: "Read article",
    minutes: "{n} min read",
    back: "All articles",
    toc: "In this article",
    note: "LAM doesn't diagnose or give medical advice. If you're worried about your child, please consult your doctor. In an emergency, call 911.",
    related: "Related in the app",
    relatedLink: "Learn more",
    keepReading: "Keep reading",
    // Tile at the end of the article grid
    ask: {
      eyebrow: "In the app",
      title: "Have a question about your child's health?",
      body: "Ask LIA. It asks the questions a triage nurse would ask and gives you a clear next step, from watching at home to seeing a doctor.",
      link: "Meet LIA",
    },
  },

  legalPages: {
    eyebrow: "Legal",
    toc: "On this page",
    englishOnly: "",
    seeAlso: "See also",
    privacy: {
      title: "Privacy Notice | Little Angel Medical",
      description:
        "How Little Angel Medical collects, uses, shares and protects personal information when you use the LAM app and website.",
    },
    terms: {
      title: "Terms of Use | Little Angel Medical",
      description: "The terms that apply when you download, access or use the LAM app by Little Angel Medical.",
    },
  },

  // Check pages (copy doc 3b–3f: Dr. Lee's text, word for word; SEO from the design spec).
  // Shared labels first, then one entry per check, all with the same shape.
  checkPage: {
    howLink: "See how it works",
    featuresEyebrow: "In the app",
    conditionsEyebrow: "What it can help with",
    // FAQ copy (section 4b), used as the emergency box on every check page.
    emergency: {
      title: "What if it's an emergency?",
      body: "Call 911 or go to the nearest emergency room. Don't wait for an app.",
    },
  },
  checkPages: {
    throat: {
      meta: {
        title: "Throat Check for Children's Sore Throats | LAM",
        description:
          "Record a short throat video and get information on whether a sore throat may be worth a strep test. For ages 3–9.",
      },
      hero: {
        ages: "Ages 3–9",
        title: { text: "", hl: "Throat Check" },
        lead: "Throat Check is a simple and effective way for parents to get an immediate assessment of their child’s sore throat. This app helps parents understand when their child might have strep throat, which is difficult to distinguish from a sore throat caused by the common cold.",
        note: "For children 3–9. Available on iPhone.",
        photoAlt: "Father holding a tissue for his toddler in bed",
        screenAlt:
          "LAM app: Throat Check recording a short video of the child's open mouth, with a template to line up the back of the throat",
      },
      created: {
        title: "We created Throat Check for children age 3 to 9",
        body: [
          "Use the LAM Child Health App to access personalized answers about your child’s sore throat, and make an informed decision on whether you should visit a physician for antibiotic treatment.",
          "Physicians may miss up to 50% of strep throat cases and identify up to 40% of non-GAS sore throat cases as requiring antibiotics. In fact, sore throat accounts for nearly 8 million antibiotic prescriptions each year, half of which may have been unnecessary.",
          "Strep throat requires antibiotics and if not treated promptly can worsen very rapidly, so it’s important to know when testing may be needed.",
        ],
        // From the paragraph above.
        stat: { value: "50%", label: "of strep throat cases may be missed by physicians" },
      },
      how: {
        title: "How Throat Check Works",
        body: [
          "The gold standard in strep throat diagnosis is throat culture. However, it takes one to two days to get the results. Our patented technology captures a short video of the throat and instantly analyzes the video for abnormal patterns and detects features that may be concerning for strep throat.",
          "It’s a real-world solution that parents can use in the middle of the night when their child wakes up with fever and a sore throat, when they need answers and support the most. Perform Throat Check whenever your child is not feeling well.",
        ],
        lia: "They can even add other details via our pediatric chatbot, LIA, which is just like speaking with a triage nurse.",
      },
      monitor: {
        title: "Signs that may point to strep throat",
        body: "Unlike colds, strep throat usually does not come with a cough, runny nose, or congestion. Symptoms tend to worsen quickly over 24–48 hours rather than building gradually.",
        steps: [
          {
            title: "Is it just the common cold?",
            body: "Acute pharyngitis (sore throat) is a common clinical condition seen in children that is most often caused by virus infection (common cold) which typically resolves on its own.",
          },
          {
            title: "Symptoms that do not match the common cold",
            body: "If your child has a sudden sore throat with fever and no cold symptoms, they may have strep throat. Strep throat is also characterized by fever (which you can verify using Vitals Check) and a child who is more tired or irritable than usual.",
          },
          {
            title: "Strep throat symptoms you should not ignore",
            body: "In addition to a sore throat and a fever, many children with strep throat will complain of headache or stomach pain, and some may have nausea or vomiting. When you look in the mouth, the throat may appear red and swollen, sometimes with white patches but this is not always the case. Swollen, tender lymph nodes in the neck are common. A fine, red rash that feels like sandpaper (scarlet fever) can also occur.",
          },
        ],
      },
      track: {
        title: "Track your progress with simple monitoring",
        body: "Once you have begun treatment, you can use the Medication Tracker to note when you administer each dose.",
        list: [],
        // When set, the section leads with this and shows a care path instead of an app screen.
        action: {
          title: "Take action as recommended by qualified health professionals",
          body: "Throat Check will guide you to consult a doctor if necessary. Because strep throat is caused by the bacteria Streptococcus pyogenes, it requires testing to confirm and antibiotics to treat.",
          pathLabel: "From Throat Check to treatment",
          path: [
            { title: "Throat Check", body: "“May be worth seeing a doctor for a strep test”" },
            { title: "Consult a doctor", body: "Testing to confirm strep throat" },
            { title: "Antibiotics to treat", body: "As prescribed by your doctor" },
            { title: "Medication Tracker", body: "Note when you give each dose" },
          ],
        },
      },
      features: {
        title: "LAM Throat Check App Features",
        items: [
          "Personalized guidance",
          "Recommended actions",
          "Communicate results with a local health care professional",
        ],
      },
      conditions: {
        title: "Quick throat assessments to help parents understand what they’re seeing",
        intro:
          "Many throat conditions share similar symptoms, but analyzing the specific visual markers of the tonsils and throat wall can offer deeper insights into whether the cause is viral, bacterial, or environmental.",
        items: [
          {
            name: "Viral Pharyngitis (Common Cold)",
            body: "Most sore throats in children are caused by viruses, and will show generalized redness and swelling, often accompanied by other symptoms like a runny nose or cough.",
          },
          {
            name: "Streptococcal Pharyngitis (Strep Throat)",
            body: "Unlike a standard cold, Strep is a bacterial infection. Visual markers often include intensely red, swollen tonsils, sometimes accompanied by white patches or streaks of pus.",
          },
          {
            name: "Post-Nasal Drip (Drainage Irritation)",
            body: "This irritation occurs when mucus drips down the back of the throat, typically resulting in small, flesh-colored bumps on the back of the throat.",
          },
          {
            name: "Hand, Foot, and Mouth Disease (Herpangina)",
            body: "This viral infection can cause distinct, painful blisters or shallow ulcers in the back of the throat and on the roof of the mouth, before the tell-tale rash appears on the hands or feet.",
          },
        ],
      },
      closingPhotoAlt: "Grandfather, mother and daughter laughing together at home",
    },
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
        action: null,
        // Drawn tracking card beside the text (decorative labels; the list above says the same).
        visual: {
          label:
            "Illustration: a baby's head shape checked at 1, 2, 3 and 4 months, with tummy time, milestone and growth trackers",
          title: "Head shape over time",
          points: ["1 mo", "2 mo", "3 mo", "4 mo"],
          latest: "Latest",
          tummy: "Tummy time",
          today: "Today",
          milestones: "Milestones",
          growth: "Growth",
        },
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
    cough: {
      meta: {
        title: "Cough Check for Children | LAM",
        description: "Record your child's cough and get guidance on whether it may need a doctor's attention.",
      },
      hero: {
        ages: "Ages 0–9",
        title: { text: "Baby AI ", hl: "Cough Checker" },
        lead: "Use our AI Cough Check for infants and children to gain valuable insights, right from your phone. Assess the type of cough your baby or child has and make an informed decision on whether to visit your doctor.",
        note: "For children 0–9. Available on iPhone.",
        photoAlt: "Mother resting her hand on her sleeping toddler's forehead on the sofa",
        screenAlt:
          "LAM app: Cough Check recording, with a timer and the prompt “Try to get 3 good coughs in a single recording”",
      },
      created: {
        title: "We created Cough Check for children of all ages, from infants to children age 9",
        body: [
          "Use the LAM Child Health App to access personalized answers about your child’s cough, to help guide what to do next.",
          "We created Cough Check to provide parents with a quick and simple way to get real, child-specific health information when your child is sick with a cough.",
        ],
        // From the "Detect cough risks" paragraph below. Drawn as a week dial with days 3–5 lit.
        stat: {
          value: "3–5",
          label: "days: when most pediatric respiratory infections peak",
          ring: { from: 28.6, len: 42.8 },
          ticks: 7,
        },
      },
      how: {
        title: "How Cough Check Works",
        body: [
          "Simply record a short audio clip of your child’s cough and our technology will analyze the cough and provide in-depth personalized assessment, in seconds.",
          "When children are sick, they have a constellation of symptoms; qualifying each one helps put the pieces together to get child-specific guidance.",
        ],
        lia: "Cough Check, with the help of our pediatric chatbot LIA, helps you identify defining symptoms (such as wheezing, rattling, hacking or barking) and provides recommendations on what can be done.",
      },
      monitor: {
        title: "Assess and monitor baby and child cough symptoms",
        body: "Baby’s respiratory health can change quickly, especially during cold and flu seasons. Parents can use the Cough Check to analyze the sound and frequency of their child’s cough. This tool is perfect for a quick assessment before a doctor’s visit, after a nap, or whenever you notice a change in your little one’s breathing!",
        steps: [
          {
            title: "Detect cough risks by analyzing cough patterns instantly",
            body: "During periods of illness or seasonal transitions, we recommend using Cough Check as soon as symptoms appear. While you can record a cough at any time, we suggest checking morning and night patterns common in conditions like croup or asthma. Monitoring beyond the first few days of a cold is vital, as most pediatric respiratory infections peak between days 3 and 5.",
          },
          {
            title: "Personalized feedback: get guidance based on your child’s specific needs",
            body: "Depending on the acoustic analysis and the symptoms you’ve logged, the app may provide immediate at-home comfort measures, such as steam therapy or hydration tips, or prompt you to consult a healthcare professional.",
          },
          {
            title: "Soothe the cough as recommended by qualified health professionals",
            body: "Implement supportive care at home as directed, or use the Medication Tracker to follow the precise dosing schedules recommended by your pediatrician.",
          },
        ],
      },
      track: {
        title: "Track your progress with simple monitoring",
        body: "Advanced acoustic AI technology allows you to monitor your child’s respiratory health directly from your phone. Track cough patterns and symptom recovery over time with precision and ease.",
        list: [],
        action: null,
        // Drawn chart beside the text: morning and night cough over a week (decorative).
        chart: {
          label:
            "Illustration: a week of morning and night cough recordings that rise to a peak around days 3 to 5, then ease",
          title: "Cough patterns over time",
          morning: "Morning",
          night: "Night",
          peak: "Peak",
          days: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
        },
      },
      features: {
        title: "LAM Cough Check App Features",
        items: [
          "Instant cough analysis",
          "Personalized guidance",
          "Recommended actions",
          "Communicate results with a local health care professional",
        ],
      },
      conditions: {
        title: "Quick cough assessments for multiple common cough types",
        intro:
          "Parents have an intuition when their child’s cough sounds concerning and Cough Check is here to help them decide how serious their child’s cough might be.",
        items: [
          {
            name: "Dry Cough",
            body: "This is a hacking, non-productive sound that typically results from a tickle in the throat caused by upper respiratory infections (like the common cold) or environmental irritants.",
          },
          {
            name: "Wet (Productive) Cough",
            body: "This sounds heavy or phlegmy because the body is physically pushing mucus out of the lower airways, which is common with viral infections, bronchitis, or pneumonia.",
          },
          {
            name: "Barking Cough",
            body: "Often compared to the sound of a barking seal, this harsh, brassy noise is a hallmark of croup, caused by swelling around the vocal cords and windpipe.",
          },
          {
            name: "Wheezing Cough",
            body: "This is a high-pitched whistling sound that occurs primarily when breathing out, usually indicating that the small airways in the lungs are narrowed or inflamed (as seen in asthma or bronchiolitis).",
          },
        ],
      },
      closingPhotoAlt: "Grandmother and granddaughter making a heart shape with their hands",
    },
    skin: {
      meta: {
        title: "Skin and Rash Check for Children | LAM",
        description: "Take a photo of a rash and get guidance on whether it may be worth having it looked at.",
      },
      hero: {
        ages: "Ages 0–9",
        title: { text: "", hl: "Skin Check" },
        lead: "Use our AI rash checker for infants and children to get quick answers, right from your phone. In seconds, you can get a personalized assessment of the type of rash your baby or child has and make an informed decision on whether to visit your doctor.",
        note: "For children 0–9. Available on iPhone.",
        photoAlt: "Smiling toddler girl crawling on the floor, her mother behind her",
        screenAlt:
          "LAM app: Skin Check, photo 1 of 3 of a baby's right hand, lined up in a square frame",
      },
      created: {
        title: "We created Skin Check for children of all ages",
        body: [
          "Use the LAM Child Health App to access personalized answers about your child’s skin rash.",
          "Skin Check can be used for children of all ages, from infants to children age 9. The LAM Child Health App gives parents guidance for a specific rash based on its characteristics, duration and location on the body.",
        ],
        // From the "Detect rash risks" paragraph below. Drawn as a full clock dial.
        stat: {
          value: "24h",
          label: "Monitoring a rash beyond the first 24 hours is vital",
          ring: { from: 0, len: 100 },
          ticks: 12,
        },
      },
      how: {
        title: "How Skin Check Works",
        body: [
          "It can be tricky for parents to decide whether their little one’ spots or patches need medical attention, especially since a child’s skin can change in an afternoon. Now, you can take a simple photo of your child’s skin lesion, and Skin Check will analyse the image of the rash and provide guidance on what to do next, taking some of the guesswork out. A picture is worth a thousand words.",
          "Skin Check helps you distinguish between common childhood irritations and viral breakouts using advanced algorithms.",
        ],
        lia: "You can even add details via our pediatric chatbot LIA, and obtain an advanced assessment that is more specific than could be offered by a list of symptoms alone.",
        screenAlt: "LAM app: Skin Check, photo 2 of 3 of a red, spotty rash on a child's back, lined up in a square frame",
      },
      monitor: {
        title: "Assess and monitor baby and child skin rash symptoms",
        body: "Parents can use Skin Check to analyze the texture, color, and spread of a new rash or bump. This tool is perfect for a quick assessment before a doctor’s visit, after a bath, or whenever you notice a sudden change in your little one’s complexion!",
        steps: [
          {
            title: "Detect rash risks by analyzing rashes instantly",
            body: "We recommend using Skin Check as soon as a new mark, bump, or patch appears. While you can assess skin at any time, we suggest checking during diaper changes and bath time to identify patterns common in conditions like eczema or heat rash. Monitoring a rash beyond the first 24 hours is vital, as viral eruptions often evolve or spread quickly, and tracking these changes helps determine if a reaction is localized to an irritant or a sign of an infection.",
          },
          {
            title: "Get personalized feedback based on your child’s specific age and symptoms",
            body: "Depending on the visual analysis and the symptoms you’ve logged, the app will provide child-specific guidance.",
          },
          {
            title: "Soothe or treat the rash according to established healthcare practices",
            body: "Skin Check may recommend immediate at-home comfort measures—such as using a cool compress or hypoallergenic moisturizer—or prompt you to consult a healthcare professional for a clinical evaluation.",
          },
        ],
      },
      track: {
        title: "Track your progress with simple monitoring",
        body: "The app also includes trackers so you can keep track of medication, milestones and more. Information is secure and can be shared with your pediatrician until your child’s rash is gone.",
        list: [],
        action: null,
        // Drawn card beside the text: a rash photographed over a few days, plus trackers (decorative).
        rash: {
          label:
            "Illustration: a rash checked on four days as it fades, with medication and milestone trackers and secure sharing with your pediatrician",
          title: "Rash over time",
          points: ["Day 1", "Day 2", "Day 3", "Day 4"],
          latest: "Latest",
          medication: "Medication",
          milestones: "Milestones",
          share: "Share",
          shareSub: "With your pediatrician",
        },
      },
      features: {
        title: "LAM Skin Check App Features",
        items: [
          "Instant rash analysis",
          "Personalized guidance",
          "Recommended actions",
          "Communicate results with a local health care professional",
        ],
      },
      conditions: {
        title: "Quick skin assessments for multiple common rash types",
        intro:
          "Many rashes can look similar, but exploring the specific details of a skin rash by analyzing a photo helps parents figure out what might be the cause and what to do about it.",
        items: [
          {
            name: "Diaper Dermatitis (Diaper Rash)",
            body: "This is the most common skin condition in infants. It is typically caused by prolonged contact with moisture, urine, or stool, which irritates the baby’s sensitive skin.",
          },
          {
            name: "Atopic Dermatitis (Eczema)",
            body: "Eczema often appears in the first six months of life and is related to a leaky skin barrier that lets moisture out and irritants in.",
          },
          {
            name: "Contact Dermatitis (Allergic Reaction)",
            body: "This occurs when the skin reacts to something it has touched. Common culprits include new laundry detergents, bubble baths, nickel (in snaps/zippers), or even saliva (drool rash).",
          },
          {
            name: "Viral Exanthems (Viral Rashes)",
            body: "Many common childhood viruses (like Roseola, Fifth Disease, or Hand, Foot, and Mouth) cause a widespread rash as the body fights the infection.",
          },
        ],
      },
      closingPhotoAlt: "Mother and father smiling at their laughing baby on the sofa",
    },
    vitals: {
      meta: {
        title: "Vitals Check: Heart and Breathing Rate | LAM",
        description:
          "Measure your child's heart rate and breathing rate with your phone's camera and light. For children 1 year and older.",
      },
      hero: {
        ages: "12 months and up",
        title: { text: "AI Vitals Check ", hl: "For Children" },
        lead: "Vitals Check provides vital sign measurements for your child (12 months and up) straight from your phone—without the wearables. With readings of key vital signs, this tool helps shed light on your child’s health.",
        note: "For children 1 year and older. Available on iPhone.",
        photoAlt: "Mother feeling her daughter's forehead and holding a thermometer on the sofa",
        screenAlt:
          "LAM app: Vitals Check recording with a fingertip over the camera, a countdown ring and the prompt “Hold still”",
      },
      created: {
        title: "We created Vitals Check for children 1 year old and older",
        body: [
          "Use the LAM Child Health App to access valuable insights into your child’s overall health, to help guide what to do next.",
          "Vitals Check is a simple way that parents can get real-time vital sign measurements using just a smartphone. Our advanced AI technology analyzes:",
        ],
        // The two measurements the copy lists, shown as a card with live traces (no numbers).
        measures: ["Pulse/heart rate", "Respiratory rate/Breathing"],
      },
      how: {
        title: "How Vitals Check Works",
        body: [
          "Simply place your child’s finger over the phone camera and light. Vitals Check will get real-time readings of heart rate and breathing rate, without the need for external devices!",
          "When children are sick, they can have multiple symptoms and presentations, making it difficult for parents to get answers. Vitals Check can help reassure you when readings are within a typical range, and let you know when it may be worth seeking medical attention.",
        ],
        lia: "Parents can also refine results by providing detailed information to our pediatric chatbot, LIA. It’s just like talking to a pediatric triage nurse.",
      },
      monitor: {
        title: "Assess and monitor toddler vital signs and fever symptoms",
        body: "Vitals signs readings provide valuable insight into a child’s overall health and become increasingly important when a child is sick to help guide next steps. This tool is perfect for a quick assessment before a doctor’s visit, after a dose of fever-reducer, or whenever you notice your little one seems unusually lethargic or flushed.",
        steps: [
          {
            title: "Track vital sign patterns over time",
            body: "We recommend using Vitals Check as soon as symptoms like lethargy, flushing, or rapid breathing appear. While you can log vitals at any time, we suggest checking morning and night to establish a baseline and monitor the fever dip common in viral infections. Monitoring trends beyond the first 24 hours of a fever is vital, as a child’s heart and respiratory rates provide the earliest signals of whether an illness is stabilizing or requiring clinical intervention.",
          },
          {
            title: "Get personalized guidance based on your child’s specific needs",
            body: "Depending on the trend of the recorded measurements and the symptoms you’ve logged, Vitals Check may recommend immediate at-home comfort measures—such as age-appropriate hydration strategies or cooling techniques for a fever— and/or prompt you to consult your pediatrician for a more detailed clinical evaluation.",
          },
          {
            title: "Decide what to do next, as recommended by qualified health professionals",
            body: "Sometimes, a sick child needs rest, rather than a long wait in the emergency room. Parents can use the information provided by Vitals Check to help decide whether to consult a doctor.",
          },
        ],
      },
      track: {
        title: "Track your child’s health progress with simple monitoring",
        body: "Vitals Check keeps a log of all previous readings, including time and date, to help track trends and allow easy sharing of information with health care professionals. It also includes a Medication Tracker so you can easily log and schedule doses if needed.",
        list: [],
        action: null,
        // Drawn card beside the text: heart and breathing trends over a week, plus the log (decorative).
        trends: {
          label:
            "Illustration: heart rate and breathing rate readings over a week that rise with a fever and then settle, with the readings log, Medication Tracker and sharing",
          title: "Vital sign trends",
          heart: "Heart rate",
          breathing: "Breathing rate",
          days: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
          log: "Log",
          logSub: "Time and date",
          medication: "Medication",
          share: "Share",
          shareSub: "With your doctor",
        },
      },
      features: {
        title: "LAM Vitals Check App Features",
        items: [
          "Instant analysis of pulse/heart rate and respiratory rate/breathing",
          "Personalized guidance",
          "Recommended actions",
          "Communicate results with a local health care professional",
        ],
      },
      conditions: {
        title: "Quick vitals assessments for children",
        intro:
          "We created Vitals Check for children 1 year and older. Vitals Check should be performed whenever your child is feeling unwell; vital signs can help provide insights into determining the root cause. You can also use Vitals Check weekly, even when your child is well, to view trends, create a baseline, and detect any variations from the norm.",
        items: [
          {
            name: "Pulse/Heart Rate",
            body: "An elevated heart rate is often the body’s earliest internal signal of physical stress, such as dehydration, high fever, or respiratory distress, even before more obvious symptoms appear.",
          },
          {
            name: "Respiratory Rate/Breathing",
            body: "Measuring the respiratory rate is the most sensitive indicator of a child’s lung health, as an increased number of breaths per minute is often the body’s first compensatory response to localized inflammation, airway narrowing, or a developing infection like pneumonia.",
          },
        ],
      },
      closingPhotoAlt: "Father hugging his smiling daughter in the kitchen",
    },
  },

  // FAQ page (copy doc 4b, word for word; SEO from the design spec).
  faqPage: {
    meta: {
      title: "Questions About the LAM App | LAM",
      description: "Answers about how LAM works, ages, privacy and what the app does and does not do.",
    },
    hero: {
      eyebrow: "FAQ",
      // Our wording (the copy doc has no FAQ headline); built from the spec's SEO title.
      title: { text: "Questions about ", hl: "the LAM app" },
      lead: "Answers about how LAM works, ages, privacy and what the app does and does not do.",
      photoAlt: "Mother holding her smiling baby on her lap",
    },
    topicsLabel: "Topics",
    stillTitle: "Still have a question?",
    groups: [
      {
        id: "about-the-app",
        title: "About the app",
        items: [
          {
            q: "What is LAM?",
            a: "An iPhone app that gives parents of children 0–9 guidance on next steps when their child is sick. It combines a symptom chat (LIA), guided phone checks and trackers.",
          },
          {
            q: "Does it replace my pediatrician?",
            a: "No. LAM gives information to help guide what could be watched at home and what may need a doctor. You and your doctor stay in charge.",
          },
          {
            q: "How is it different from Google or ChatGPT?",
            a: "They can only read what you type. LAM looks at your child's throat, cough, skin and more through your phone, combines it with symptoms, and gives guidance built for children.",
          },
          {
            q: "What ages does it work for?",
            a: "Children 0–9. Throat Check is for ages 3–9. Head Check is for 0–12 months. Vitals is for 12 months and up.",
          },
          {
            q: "What if I do the check wrong?",
            a: "The app guides each step and tells you when a video or recording isn't clear enough to use.",
          },
          {
            q: "Is it available on Android?",
            a: "Coming soon. LAM is available on iPhone today.",
          },
          {
            q: "Is LAM a medical device?",
            a: "No. LAM is not a regulated medical device and has not been cleared by Health Canada or the FDA. It gives information to help you decide on next steps.",
          },
        ],
      },
      {
        id: "privacy-and-data",
        title: "Privacy and data",
        items: [
          {
            q: "Who can see my child's data?",
            a: "Only you, and anyone you choose to share it with. Your data is encrypted, never sold and never shared with advertisers.",
          },
          {
            // TODO: confirm. The copy doc gives this as example wording, to match the consent policy.
            q: "Do you use my child's data to train your AI?",
            a: "Only with your permission. You can choose to let us use de-identified checks to improve accuracy. You can change this anytime in Settings.",
          },
          {
            q: "Can I delete my data?",
            a: "Yes, anytime, from the app settings.",
          },
          // TODO: "Where is my data stored?" goes here once the region is confirmed (copy doc: "[Canada / US region, confirm]").
        ],
      },
    ],
    // Safety (one question): shown as the emergency box, text from `checkPage.emergency`.
    safetyTitle: "Safety",
  },

  // About (copy doc 5a–5c). Two pages: Mission, and Team & advisors.
  about: {
    eyebrow: "About",
    tabsLabel: "About pages",
  },
  missionPage: {
    meta: {
      title: "About Little Angel Medical",
      description: "Built by physicians, engineers and parents to help families with guidance when a child is sick.",
    },
    hero: {
      title: { text: "Every parent deserves a second opinion ", hl: "at 2 a.m." },
      // The spec's About description, used as the lead (the copy doc has none).
      lead: "Built by physicians, engineers and parents to help families with guidance when a child is sick.",
      photoAlt: "Little girl hugging her laughing mother from behind",
      // phone status bar time + the real LIA chat screen
      clock: "2:00",
      screenAlt: "LAM app at 2:00 a.m.: a parent chatting with LIA, who asks what they have noticed about their daughter's fever",
    },
    problem: {
      title: "The problem",
      body: "Children get sick often, usually when the clinic is closed. Parents either wait and worry, or spend hours in an emergency room for a reassuring answer. Symptom searches can't look at a child.",
    },
    what: {
      title: "What we do",
      body: "Little Angel Medical turns the phone in your pocket into a guided physical exam for children. We combine AI with the clinical judgment of physicians, so parents get guidance on next steps and doctors get better information.",
      checksLabel: "The guided exam, on your phone",
      checks: ["Throat", "Head", "Cough", "Skin", "Vitals"],
    },
    story: {
      title: "Our story",
      // TODO: the copy doc asks for 1–2 more sentences on the founding story.
      body: "Founded in Montréal in 2018 by a surgeon and engineers who are also parents.",
      photoAlt: "Parents holding their baby while a smiling doctor greets her",
      facts: [
        { value: "2018", label: "Founded" },
        { value: "Montréal", label: "Where it started" },
      ],
    },
    going: {
      title: "Where we're going",
      body: "Bringing the same checks to nurse lines, virtual care and clinics, so a child gets the right care, at the right place, the first time.",
      // Not a sequence: the same checks, offered by each of these services on its own.
      pathLabel: "The same LAM checks, brought to nurse lines, virtual care and clinics",
      stops: ["Nurse lines", "Virtual care", "Clinics"],
      partnerLink: "Partner with us",
    },
  },
  teamPage: {
    meta: {
      title: "Team and Advisors | Little Angel Medical",
      description: "Built by physicians, engineers and parents to help families with guidance when a child is sick.",
    },
    hero: {
      title: { text: "Our ", hl: "team" },
      lead: "Built by physicians, engineers and parents to help families with guidance when a child is sick.",
    },
    teamTitle: "Team",
    team: [
      {
        name: "Dr. James Lee",
        role: "CEO & CMO, co-founder",
        bio: "Plastic and reconstructive surgeon; assistant professor of surgery, McGill University; electrical engineer; MSc in surgical innovation",
      },
      {
        name: "Chirag Rakholiya",
        role: "CTO",
        bio: "Computer engineer; MSc in information systems security; has built LAM's platform since 2018",
      },
      {
        name: "Matthew Toews, PhD",
        role: "Chief AI Officer",
        bio: "Engineering professor at ÉTS; former Harvard researcher in medical image analysis",
      },
      {
        name: "Chad Bitar",
        role: "COO & CPO",
        bio: "Electrical engineer; operations and project leadership at KBR and Jacobs",
      },
      {
        name: "Dominic Lalli",
        role: "Head of Sales & Business Development",
        bio: "McGill engineer; MSc in control systems; Head of Sales, Americas at Zebra Technologies",
      },
    ],
    photoAlt: "Headshot of",
    advisorsTitle: "Advisors",
    advisors: [
      { name: "Dr. Youssef Tahiri", role: "Pediatric craniofacial surgeon" },
      { name: "Piotr Duma", role: "Cranial orthotist" },
      { name: "Dr. Catherine Charpentier", role: "General practitioner" },
    ],
    cta: {
      join: "Join our team",
      partner: "Partner with us",
    },
  },

  // Shared form text (Contact, Investors). Our wording: the copy doc has none for these.
  forms: {
    required: "Please fill in this field.",
    invalidEmail: "Please enter a valid email address.",
    sending: "Sending…",
    privacy: "We only use these details to reply to you. See our",
    privacyLink: "Privacy Notice",
    successTitle: "Thank you",
    successBody: "Your message is on its way. We'll get back to you soon.",
    mailtoTitle: "Almost there",
    mailtoBody: "Your email app should now open with your message filled in. Press send there to reach us.",
    errorBody: "Something went wrong. Please try again, or email us at",
    again: "Send another message",
  },

  // Contact (copy doc 7b; SEO from the design spec).
  contactPage: {
    meta: {
      title: "Contact Little Angel Medical",
      description: "Questions about the app, partnerships, investing or media.",
    },
    hero: {
      eyebrow: "Contact",
      title: { text: "How can we ", hl: "help?" },
      // the spec's Contact description, used as the lead (the copy doc has none)
      lead: "Questions about the app, partnerships, investing or media.",
    },
    routesLabel: "Who to contact",
    routes: [
      { who: "Parents", what: "Questions about the app or your subscription", action: "Contact support" },
      { who: "Partners", what: "Pilots and integration", action: "Book a pilot" },
      { who: "Investors and media", what: "", action: "info@littleangelmedical.com" },
    ],
    form: {
      title: "Send us a message", // our wording
      subject: "Message from the LAM website",
      fields: {
        name: "Name",
        email: "Email",
        topic: "Topic",
        topicPlaceholder: "Choose a topic",
        message: "Message",
      },
      topics: ["App support", "Partnerships", "Investors", "Media", "Other"],
      submit: "Send message", // our wording
    },
    officesTitle: "Offices",
    offices: [
      { city: "Montréal", address: "1155 Rue Metcalfe, Suite 1588, Montréal, QC H3B 2V6" },
      { city: "Miami", address: "1395 Brickell Ave., Suite 800, Miami, FL 33131" },
    ],
    directions: "Get directions",
    photoAlt: "Smiling mother carrying her young daughter on her back",
  },

  // Investors (copy doc 7a). Never show traction metrics, patents, round size, valuation or amounts.
  investorsPage: {
    meta: {
      title: "Investors | Little Angel Medical",
      description: "Request the Little Angel Medical investor deck.",
    },
    hero: {
      eyebrow: "Investors",
      title: { text: "Building the physical exam layer for ", hl: "pediatric remote care." },
      cta: "Request our investor deck",
      photoAlt: "Baby lying on the floor, smiling and reaching up toward the camera",
    },
    body: "Little Angel Medical turns a smartphone into a guided pediatric exam. Parents use the LAM app directly, and nurse lines, virtual care platforms and triage engines can add the same guided checks to their own services.",
    hub: {
      label: "The same guided checks: used by parents in the LAM app, and added by nurse lines, virtual care platforms and triage engines",
      stops: ["Parents, in the LAM app", "Nurse lines", "Virtual care platforms", "Triage engines"],
    },
    form: {
      title: "Request our investor deck",
      subject: "Investor deck request",
      fields: { name: "Name", email: "Email", firm: "Firm", message: "Message" },
      submit: "Request our investor deck",
    },
    mediaNote: "Investors and media:",
  },

  // For Partners tab (copy doc 6a–6f). Own look: data-theme="partners".
  // Never publish per-exam prices. Mockup text (`mock`) is demo data for the drawn product screens.
  partnersPages: {
    learnMore: "Learn more",
    benefitsTitle: "Benefits",
    closing: {
      // 6f headline + copy, reused as the closing band on every partner page
      title: "Start with a focused pilot.",
      body: "Most pilots start with one check, one team and a clear goal set together, such as nurse time saved per call.",
    },
    mock: {
      summaryTitle: "Clinician summary",
      demo: "Sample · demo data",
      child: "Demo child · 4 years",
      heartRate: "Heart rate",
      breathingRate: "Breathing rate",
      bpm: "bpm",
      perMin: "/min",
      cough: "Cough recording",
      throat: "Throat image",
      symptoms: "Symptom summary",
      symptomList: ["Fever since yesterday", "Sore throat", "Drinking less than usual"],
      captured: "Captured by parent",
      smsFrom: "Nurse line",
      smsText: "Your nurse sent a short guided check for your child. It takes a few minutes.",
      smsButton: "Start the check",
      stepOf: "Step 2 of 3",
      coughTitle: "Record a cough",
      coughHint: "Hold the phone near your child",
      record: "Recording",
      nurseScreen: "Nurse screen",
      onCall: "On call",
      videoVisit: "Video visit",
      live: "Live",
      examPanel: "Exam",
      throatCapture: "Throat capture",
      sdkTitle: "Throat capture",
      sdkHint: "Open wide and say “ahh”",
      quality: "Image quality checked",
      json: "Structured JSON",
    },
    home: {
      meta: {
        title: "Pediatric Exam Layer for Remote Care | LAM for Partners",
        description:
          "Add vital signs, cough recordings and throat images to nurse triage, virtual care and triage engines, with a symptom summary.",
      },
      hero: {
        eyebrow: "For Partners",
        title: { text: "The pediatric physical exam layer ", hl: "for remote care." },
        sub: "Add a guided, phone-based exam to every pediatric call or visit. Parents capture vital signs, a cough recording and a throat image from a link; your clinicians get structured findings and a symptom summary before they decide.",
        book: "Book a pilot",
        how: "See how it works",
      },
      video: {
        playAria: "Play the LAM partner video",
        title: "See the exam layer in action",
        sub: "From a nurse's text link to a clinician summary, in under two minutes.",
        caption: "Captions available in English and French.",
      },
      problem: {
        title: "The problem",
        body: "Remote pediatric triage runs on what the parent says. Nobody can count the child's breathing, hear the cough or look in the throat, so calls run longer and more children are sent in “to be safe.”",
      },
      adds: {
        title: "What LAM adds",
        body: "Vital signs (heart rate and breathing rate), a cough recording and a clinically useful throat image, captured by the parent with guidance and delivered to the point of care with a summary of symptoms.",
        items: ["Heart rate", "Breathing rate", "Cough recording", "Throat image", "Symptom summary"],
      },
      who: {
        title: "Who we work with",
      },
    },
    nurse: {
      meta: {
        title: "Nurse Triage Lines | LAM for Partners",
        description:
          "Send a text link while the parent waits: vital signs, a cough recording and a throat image arrive as a structured summary for your nurse.",
      },
      title: { text: "Give your nurses ", hl: "eyes and ears on the child." },
      body: "While the parent waits, send a text link. The parent completes a symptom intake, then captures vital signs, a cough recording and a throat image with guided steps. Your nurse opens the call with a structured summary already on screen.",
      benefits: [
        "Less time on intake per call",
        "Objective findings (heart rate, breathing rate, cough, throat), not just reported symptoms",
        "No app download for the parent",
        "Works with voice-only lines",
      ],
      note: {
        title: "Info for nurses only",
        body: "LAM gives no advice to parents in this setup. The nurse makes every decision.",
      },
      cta: "Book a nurse-line pilot",
      flowLabel: "A text link on the parent's phone, the guided capture, then the summary on the nurse's screen",
    },
    virtual: {
      meta: {
        title: "Virtual Care Platforms | LAM for Partners",
        description:
          "Guide parents through vital signs, a cough recording and a throat capture before or during a video visit, with structured findings for your physician.",
      },
      title: { text: "Turn a video visit ", hl: "into an exam." },
      body: "A video visit can't measure a child's breathing rate, capture a clear cough or show the tonsils properly. LAM guides the parent through vital signs, a cough recording and a throat capture before or during the visit, and returns structured findings your physician can use.",
      benefits: [
        "More information for decisions such as strep testing",
        "Fewer “come in to be seen” referrals made only for lack of an exam",
        "Embed in your app (SDK) or send a hosted link",
      ],
      cta: "Talk to us about integration",
      visualLabel: "A video visit with an exam panel showing vital signs and a throat capture",
    },
    api: {
      meta: {
        title: "Triage Engines & API | LAM for Partners",
        description:
          "Add capture and AI analysis for vital signs, cough and throat to your triage engine through an API, with structured findings your logic can use.",
      },
      title: { text: "Add physical exam inputs ", hl: "to your triage engine." },
      body: "Your engine already handles symptoms. LAM adds capture and AI analysis for vital signs, cough and throat through an API, returning structured findings your logic can use.",
      includesTitle: "Includes",
      includes: [
        "Guided capture screens (SDK or web)",
        "Capture quality checks",
        "AI analysis",
        "Structured JSON output",
        "Developer documentation (on request)",
      ],
      cta: "Request API access",
      visualLabel: "A guided capture screen from the SDK and a structured JSON response",
    },
    how: {
      meta: {
        title: "How It Works & Integration | LAM for Partners",
        description:
          "Trigger, capture, analyze, deliver: a hosted exam link, an iOS/Android SDK or a REST API. Pilot pricing on request.",
      },
      // the copy doc gives no headline for 6e: its section name
      title: { text: "How it works ", hl: "& integration" },
      stepsLabel: "Four steps",
      steps: [
        { title: "Trigger", body: "Your nurse, physician or system sends a link, or your app opens the LAM SDK." },
        { title: "Capture", body: "The parent follows guided steps. LAM checks image quality and asks for a retake if needed." },
        { title: "Analyze", body: "LAM's AI produces findings, combined with symptom intake." },
        { title: "Deliver", body: "A short clinician summary, by secure web view, PDF or API." },
      ],
      formatsTitle: "Formats",
      formats: [
        { title: "Hosted exam link", body: "No integration needed" },
        { title: "iOS/Android SDK", body: "" },
        { title: "REST API", body: "" },
      ],
      sampleTitle: "Sample clinician summary",
      pricing: "Pilot pricing on request.",
    },
    pilot: {
      meta: {
        title: "Book a Pilot | LAM for Partners",
        description:
          "Most pilots start with one check, one team and a clear goal set together, such as nurse time saved per call.",
      },
      title: { text: "Start with a ", hl: "focused pilot." },
      body: "Most pilots start with one check, one team and a clear goal set together, such as nurse time saved per call.",
      formTitle: "Book a pilot",
      subject: "Pilot request",
      fields: {
        name: "Name",
        email: "Work email",
        organization: "Organization",
        type: "Type",
        typePlaceholder: "Choose a type",
        country: "Country",
        volume: "Monthly pediatric calls or visits",
        message: "Message",
      },
      types: ["Nurse line", "Virtual care", "Triage engine", "Other"],
      submit: "Request a pilot",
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
