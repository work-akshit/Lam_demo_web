export interface CheckStep {
  label: string;
  description: string;
}

export interface CheckBenefit {
  title: string;
  description: string;
}

export interface CheckCondition {
  name: string;
  description: string;
}

export interface CheckPageData {
  slug: string;
  navLabel: string;
  metaTitle: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroSecondary: string;
  ageRange: string;
  screenshotCapture: string;
  screenshotCaptureAlt: string;
  screenshotResult?: string;
  screenshotResultAlt?: string;
  lifestyleImage: string;
  lifestyleAlt: string;
  createdForParagraphs: string[];
  howItWorksParagraphs: string[];
  steps: CheckStep[];
  benefits: CheckBenefit[];
  features: string[];
  conditionsTitle: string;
  conditionsIntro: string;
  conditions: CheckCondition[];
}

export const CHECK_PAGES: CheckPageData[] = [
  {
    slug: "flat-head-check",
    navLabel: "Flat Head Check",
    metaTitle: "Flat Head Check: Baby Head Health App",
    eyebrow: "LAM Child Health App",
    heroTitle: "Complete Flat Head Check",
    heroDescription:
      "Monitor your baby's head shape development with confidence. Use Flat Head Check to get instant analysis and personalized guidance, right from your phone.",
    heroSecondary:
      "Get peace of mind that your baby's head is developing well with instant insights into their unique head shape development.",
    ageRange: "0–12 months",
    screenshotCapture: "/images/app-screenshots/flat-head-check-screenshot.png",
    screenshotCaptureAlt: "LAM app Head Check screen capturing the top of a baby's head with alignment guides",
    lifestyleImage: "/images/lifestyle/Mom-holding-baby-on-lap-LAM-scaled.webp",
    lifestyleAlt: "Mother holding her baby on her lap at home",
    createdForParagraphs: [
      "We created Flat Head Check to help you monitor head shape development over time. Since a baby's head is soft and malleable in the first year of life, flat areas can develop during this period fairly quickly.",
    ],
    howItWorksParagraphs: [
      "Our technology captures a brief video from the top of the child's head to instantly analyze head shape, delivering results that meet clinical standards in seconds. Flat Head Check will catch any flat areas or abnormal development patterns (such as brachycephaly and scaphocephaly), provide severity measurements, and help with recommendations on what can be done.",
      "If you have questions or specific information to add, you can further customize your assessment using our pediatric chatbot, LIA. It's just like talking to a nurse.",
    ],
    steps: [
      { label: "Capture", description: "Record a brief video from the top of your baby's head." },
      { label: "Instant Analysis", description: "Our patented AI instantly analyzes head shape and flags flat areas or abnormal patterns like brachycephaly and scaphocephaly." },
      { label: "Personalize with LIA", description: "Add extra details to our pediatric chatbot LIA for a more specific assessment." },
    ],
    benefits: [
      { title: "Measure and monitor baby head health", description: "Baby's heads develop rapidly from 0 to 12 months of age. Parents can use Flat Head Check to do a quick check-up every week, during tummy time or bath time!" },
      { title: "Early detection is key", description: "During the first year of life, we recommend using Flat Head Check on a weekly basis. Head checks beyond 12 months of age are not necessarily required as 90% of head shape development occurs in the first year of life." },
      { title: "Personalized guidance", description: "Depending on the results of your initial assessment, you may be prompted to try specific exercises or contact a specialist in your area to address your baby's unique needs." },
      { title: "Easy, step-by-step exercises", description: "Simple repositioning exercises and adequate tummy time can help address head shape concerns, recommended by qualified health professionals." },
      { title: "Track your progress", description: "Patented AI technology helps you monitor your baby's head shape development right from your phone, plus one-tap tummy time tracking, head shape milestones, and growth chart tracking." },
    ],
    features: [
      "Instant baby head shape analysis",
      "Personalized guidance",
      "Easy, step-by-step exercises",
      "Communicate results with a local health care professional",
    ],
    conditionsTitle: "Conditions Flat Head Check Can Help Identify",
    conditionsIntro:
      "Flat Head Check is a simple and easy way for parents to get a flat head syndrome assessment to ensure their baby's healthy head development.",
    conditions: [
      { name: "Torticollis", description: "An abnormal, asymmetrical head or neck position, where the head tilts to one side while the chin rotates to the other." },
      { name: "Plagiocephaly", description: "A flat spot on one side or the back of a baby's head, often called flat head syndrome, caused by consistent pressure on the soft skull from sleeping positions or tight neck muscles." },
      { name: "Brachycephaly", description: "A wider, shorter infant head shape characterized by the flattening of the back of the skull, usually caused by prolonged pressure on the back of the head." },
      { name: "Scaphocephaly", description: "A long, narrow head shape resulting from the premature fusion of the sagittal suture." },
    ],
  },
  {
    slug: "cough-check",
    navLabel: "Cough Check",
    metaTitle: "Cough Check: Baby AI Cough Checker",
    eyebrow: "LAM Child Health App",
    heroTitle: "Baby AI Cough Checker",
    heroDescription:
      "Use our AI Cough Check for infants and children to gain valuable insights, right from your phone. Assess the type of cough your baby or child has and make an informed decision on whether to visit your doctor.",
    heroSecondary:
      "Get personalized answers about your child's cough, so you know exactly what to do next.",
    ageRange: "All ages (infants to teens)",
    screenshotCapture: "/images/app-screenshots/cough-check-recording-screenshot.png",
    screenshotCaptureAlt: "LAM app Cough Check screen recording a child's cough",
    screenshotResult: "/images/app-screenshots/cough-check-result-screenshot.png",
    screenshotResultAlt: "LAM app Cough Check result showing a wet productive cough breakdown",
    lifestyleImage: "/images/lifestyle/Father-holding-tissue-for-toddler-to-blow-nose-LAM-scaled.webp",
    lifestyleAlt: "Father helping his toddler blow their nose",
    createdForParagraphs: [
      "We created Cough Check to provide parents with a quick and simple way to get real, child-specific health information when your child is sick with a cough.",
    ],
    howItWorksParagraphs: [
      "Simply record a short audio clip of your child's cough and our patented technology will analyze the cough and provide an in-depth personalized assessment that meets clinical standards, in seconds.",
      "When children are sick, they have a constellation of symptoms; qualifying each one helps put the pieces together to get legitimate, child-specific answers. Cough Check, with the help of our pediatric chatbot LIA, helps you identify defining symptoms (such as wheezing, rattling, hacking or barking) and provides recommendations on what can be done.",
    ],
    steps: [
      { label: "Capture", description: "Record a short audio clip of your child's cough." },
      { label: "Instant Analysis", description: "Our patented technology analyzes the sound and delivers a clinical-grade assessment in seconds." },
      { label: "Personalize with LIA", description: "Tell LIA about other symptoms like wheezing or rattling for a more complete picture." },
    ],
    benefits: [
      { title: "Assess and monitor cough symptoms", description: "Baby's respiratory health can change quickly, especially during cold and flu seasons. This tool is perfect for a quick assessment before a doctor's visit, after a nap, or whenever you notice a change in your little one's breathing." },
      { title: "Detect cough risks instantly", description: "We recommend using Cough Check as soon as symptoms appear. Monitoring beyond the first few days of a cold is vital, as most pediatric respiratory infections peak between days 3 and 5." },
      { title: "Personalized feedback", description: "Depending on the acoustic analysis and the symptoms you've logged, the app may provide immediate at-home comfort measures, such as steam therapy or hydration tips, or prompt you to consult a healthcare professional." },
      { title: "Soothe the cough", description: "Implement supportive care at home as directed, or use the Medication Tracker to follow the precise dosing schedules recommended by your pediatrician." },
      { title: "Track your progress", description: "Advanced acoustic AI technology allows you to monitor your child's respiratory health directly from your phone. Track cough patterns and symptom recovery over time with precision and ease." },
    ],
    features: [
      "Instant cough analysis",
      "Personalized guidance",
      "Recommended actions",
      "Communicate results with a local health care professional",
    ],
    conditionsTitle: "Common Cough Types Cough Check Can Help Identify",
    conditionsIntro:
      "Parents have an intuition when their child's cough sounds concerning and Cough Check is here to help them decide how serious their child's cough might be.",
    conditions: [
      { name: "Dry Cough", description: "A hacking, non-productive sound that typically results from a tickle in the throat caused by upper respiratory infections (like the common cold) or environmental irritants." },
      { name: "Wet (Productive) Cough", description: "Sounds heavy or phlegmy because the body is physically pushing mucus out of the lower airways, common with viral infections, bronchitis, or pneumonia." },
      { name: "Barking Cough", description: "Often compared to the sound of a barking seal, this harsh, brassy noise is a hallmark of croup, caused by swelling around the vocal cords and windpipe." },
      { name: "Wheezing Cough", description: "A high-pitched whistling sound that occurs primarily when breathing out, usually indicating narrowed or inflamed small airways (as seen in asthma or bronchiolitis)." },
    ],
  },
  {
    slug: "skin-rash-check",
    navLabel: "Skin Check",
    metaTitle: "Skin Check: AI Skin Checker for Babies and Children",
    eyebrow: "LAM Child Health App",
    heroTitle: "AI Skin & Rash Checker",
    heroDescription:
      "Use our AI rash checker for infants and children to get quick answers, right from your phone. In seconds, get a personalized assessment of the type of rash your baby or child has and make an informed decision on whether to visit your doctor.",
    heroSecondary: "Get personalized answers about your child's skin rash.",
    ageRange: "All ages (infants to teens)",
    screenshotCapture: "/images/app-screenshots/skin-check-photo.png",
    screenshotCaptureAlt: "LAM app Skin Check screen photographing a rash",
    screenshotResult: "/images/app-screenshots/skin-check-result.png",
    screenshotResultAlt: "LAM app Skin Check result showing an allergy-like pattern breakdown with affected areas",
    lifestyleImage: "/images/lifestyle/Mother-caring-for-one-year-old-daughter-LAM.webp",
    lifestyleAlt: "Mother caring for her one-year-old daughter",
    createdForParagraphs: [
      "Skin Check can be used for children of all ages, from infants to teenagers. The LAM Child Health App gives parents real answers for a specific rash based on its characteristics, duration and location on the body.",
    ],
    howItWorksParagraphs: [
      "It can be tricky for parents to decide whether their little one's spots or patches need medical attention, especially since a child's skin can change in an afternoon. Take a simple photo of your child's skin lesion, and Skin Check will analyze the image of the rash and provide reliable answers and guidance on what to do next, removing the guesswork.",
      "Skin Check helps you distinguish between common childhood irritations and viral breakouts using advanced algorithms. You can even add details via our pediatric chatbot LIA, and obtain an advanced assessment that is more specific than could be offered by a list of symptoms alone.",
    ],
    steps: [
      { label: "Capture", description: "Take a simple photo of your child's skin lesion or rash." },
      { label: "Instant Analysis", description: "Skin Check analyzes the image and offers guidance on what to do next." },
      { label: "Personalize with LIA", description: "Add details via LIA for an assessment more specific than symptoms alone." },
    ],
    benefits: [
      { title: "Assess and monitor rash symptoms", description: "Parents can use Skin Check to analyze the texture, color, and spread of a new rash or bump. Perfect for a quick assessment before a doctor's visit, after a bath, or whenever you notice a sudden change in your little one's complexion." },
      { title: "Detect rash risks instantly", description: "We recommend using Skin Check as soon as a new mark, bump, or patch appears. Monitoring a rash beyond the first 24 hours is vital, as viral eruptions often evolve or spread quickly." },
      { title: "Personalized feedback", description: "Depending on the visual analysis and the symptoms you've logged, the app will provide child-specific results and advice based on your child's specific age and symptoms." },
      { title: "Soothe or treat the rash", description: "Skin Check may recommend immediate at-home comfort measures—such as a cool compress or hypoallergenic moisturizer—or prompt you to consult a healthcare professional." },
      { title: "Track your progress", description: "The app includes trackers so you can keep track of medication, milestones and more. Information is secure and can be shared with your pediatrician until your child's rash is gone." },
    ],
    features: [
      "Instant rash analysis",
      "Personalized guidance",
      "Recommended actions",
      "Communicate results with a local health care professional",
    ],
    conditionsTitle: "Common Rash Types Skin Check Can Help Identify",
    conditionsIntro:
      "Many rashes can look similar, but exploring the specific details of a skin rash by analyzing a photo helps parents figure out what might be the cause and what to do about it.",
    conditions: [
      { name: "Diaper Dermatitis (Diaper Rash)", description: "The most common skin condition in infants, typically caused by prolonged contact with moisture, urine, or stool, which irritates the baby's sensitive skin." },
      { name: "Atopic Dermatitis (Eczema)", description: "Often appears in the first six months of life and is related to a leaky skin barrier that lets moisture out and irritants in." },
      { name: "Contact Dermatitis (Allergic Reaction)", description: "Occurs when the skin reacts to something it has touched. Common culprits include new laundry detergents, bubble baths, nickel, or saliva (drool rash)." },
      { name: "Viral Exanthems (Viral Rashes)", description: "Many common childhood viruses (like Roseola, Fifth Disease, or Hand, Foot, and Mouth) cause a widespread rash as the body fights the infection." },
    ],
  },
  {
    slug: "throat-check",
    navLabel: "Throat Check",
    metaTitle: "Throat Checker: Sore Throat App by Little Angel Medical",
    eyebrow: "LAM Child Health App",
    heroTitle: "Throat Check",
    heroDescription:
      "Throat Check is a simple and effective way for parents to get an immediate assessment of their child's sore throat. This app helps parents understand when their child might have strep throat, which is difficult to distinguish from a sore throat caused by the common cold.",
    heroSecondary:
      "Get personalized answers about your child's sore throat, and make an informed decision on whether you should visit a physician for antibiotic treatment.",
    ageRange: "Ages 3–11",
    screenshotCapture: "/images/app-screenshots/throat-check-photo.png",
    screenshotCaptureAlt: "LAM app Throat Check screen capturing a video of a child's throat",
    screenshotResult: "/images/app-screenshots/throat-check-result.png",
    screenshotResultAlt: "LAM app Throat Check result screen with an assessment breakdown",
    lifestyleImage: "/images/lifestyle/Mom-comforting-sick-toddler-LAM-scaled.webp",
    lifestyleAlt: "Mother comforting her sick toddler",
    createdForParagraphs: [
      "Physicians may miss up to 50% of strep throat cases and identify up to 40% of non-GAS sore throat cases as requiring antibiotics. Sore throat accounts for nearly 8 million antibiotic prescriptions each year, half of which may have been unnecessary.",
      "Strep throat requires antibiotics and if not treated promptly can worsen very rapidly, so it's important to make an accurate diagnosis.",
    ],
    howItWorksParagraphs: [
      "The gold standard in strep throat diagnosis is throat culture. However, it takes one to two days to get the results. Our patented technology captures a short video of the throat and instantly analyzes the video for abnormal patterns and detects features that may be concerning for strep throat.",
      "It's a real-world solution that parents can use in the middle of the night when their child wakes up with fever and a sore throat, when they need answers and support the most. They can even add other details via our pediatric chatbot, LIA, which is just like speaking with a triage nurse.",
    ],
    steps: [
      { label: "Capture", description: "Record a short video of your child's throat." },
      { label: "Instant Analysis", description: "Our technology instantly analyzes the video for patterns that may be concerning for strep throat." },
      { label: "Personalize with LIA", description: "Add extra symptoms to LIA, just like speaking with a triage nurse." },
    ],
    benefits: [
      { title: "Find out whether it's strep throat", description: "Unlike colds, strep throat usually does not come with a cough, runny nose, or congestion. Symptoms tend to worsen quickly over 24–48 hours rather than building gradually." },
      { title: "Or just the common cold?", description: "Acute pharyngitis (sore throat) is a common clinical condition seen in children that is most often caused by virus infection (common cold) which typically resolves on its own." },
      { title: "Symptoms that don't match a cold", description: "If your child has a sudden sore throat with fever and no cold symptoms, they may have strep throat—also characterized by fever (verify using Vitals Check) and a child who is more tired or irritable than usual." },
      { title: "Symptoms you should not ignore", description: "In addition to a sore throat and fever, many children with strep throat will complain of headache or stomach pain. Swollen, tender lymph nodes in the neck are common, and a sandpaper-like rash can also occur." },
      { title: "Take action, track your progress", description: "Throat Check will guide you to consult a doctor if necessary, since strep throat requires testing to confirm and antibiotics to treat. Use the Medication Tracker to note each dose once treatment begins." },
    ],
    features: [
      "Instant throat analysis",
      "Personalized guidance",
      "Recommended actions",
      "Communicate results with a local health care professional",
    ],
    conditionsTitle: "Common Throat Conditions Throat Check Can Help Identify",
    conditionsIntro:
      "Many throat conditions share similar symptoms, but analyzing the specific visual markers of the tonsils and throat wall can offer deeper insights into whether the cause is viral, bacterial, or environmental.",
    conditions: [
      { name: "Viral Pharyngitis (Common Cold)", description: "Most sore throats in children are caused by viruses, showing generalized redness and swelling, often with a runny nose or cough." },
      { name: "Streptococcal Pharyngitis (Strep Throat)", description: "A bacterial infection with visual markers often including intensely red, swollen tonsils, sometimes with white patches or streaks of pus." },
      { name: "Post-Nasal Drip (Drainage Irritation)", description: "Occurs when mucus drips down the back of the throat, typically resulting in small, flesh-colored bumps on the back of the throat." },
      { name: "Hand, Foot, and Mouth Disease (Herpangina)", description: "A viral infection that can cause distinct, painful blisters or shallow ulcers in the back of the throat, before the tell-tale rash appears on hands or feet." },
    ],
  },
  {
    slug: "vitals-fever-check",
    navLabel: "Vitals Check",
    metaTitle: "Vitals Checker: Child Fever and Vitals AI Checker",
    eyebrow: "LAM Child Health App",
    heroTitle: "AI Vitals Check for Children and Teens",
    heroDescription:
      "Vitals Check provides vital sign measurements for your child (12 months and up) straight from your phone—without the wearables. With objective readings of the essential vital signs, this tool helps shed light on your child's health.",
    heroSecondary:
      "Get valuable insights into your child's overall health, so you can decide exactly what to do next.",
    ageRange: "1 year and up",
    screenshotCapture: "/images/app-screenshots/vitals-check-measurement.png",
    screenshotCaptureAlt: "LAM app Vitals Check screen measuring a reading via the phone camera",
    screenshotResult: "/images/app-screenshots/vitals-check-result.png",
    screenshotResultAlt: "LAM app Vitals Check result screen with heart rate, SpO2 and temperature readings",
    lifestyleImage: "/images/lifestyle/Mother-checking-young-daughter-temperature-LAM-scaled.webp",
    lifestyleAlt: "Mother checking her young daughter's temperature",
    createdForParagraphs: [
      "Vitals Check is a simple way that parents can get real-time vital sign measurements using just a smartphone. Our advanced AI technology analyzes pulse/heart rate, SpO2/blood oxygen saturation levels, respiratory rate/breathing, and temperature/fever readings.",
    ],
    howItWorksParagraphs: [
      "Simply place your child's finger over the phone camera and light. Vitals Check will get real-time readings of essential vital signs that meet clinical standards, without the need for external devices!",
      "When children are sick, they can have multiple symptoms and presentations, making it difficult for parents to get answers. Vitals Check can reassure you when everything is within range, and alert you to seek medical attention when things are not. Parents can also refine results by providing detailed information to our pediatric chatbot, LIA.",
    ],
    steps: [
      { label: "Capture", description: "Place your child's finger over the phone camera and light." },
      { label: "Instant Analysis", description: "Get real-time readings for heart rate, SpO2, respiratory rate and temperature—no wearables needed." },
      { label: "Personalize with LIA", description: "Refine your results by chatting with LIA, just like talking to a triage nurse." },
    ],
    benefits: [
      { title: "Assess and monitor vital signs", description: "Vital sign readings provide valuable insight into a child's overall health and become increasingly important when a child is sick, helping rule in or rule out potential diagnoses." },
      { title: "Detect risks instantly", description: "We recommend using Vitals Check as soon as symptoms like lethargy, flushing, or rapid breathing appear. Checking morning and night helps establish a baseline and monitor the fever dip common in viral infections." },
      { title: "Personalized guidance", description: "Depending on the trend of the recorded measurements and symptoms you've logged, Vitals Check may recommend at-home comfort measures or prompt you to consult your pediatrician." },
      { title: "Decide what to do next", description: "Sometimes, a sick child needs rest, rather than a long wait in the emergency room. Parents can use the information provided by Vitals Check to decide whether to consult a doctor." },
      { title: "Track your progress", description: "Vitals Check keeps a log of all previous readings, including time and date, to help track trends and share information with health care professionals, plus a built-in Medication Tracker." },
    ],
    features: [
      "Instant analysis of pulse, SpO2, respiratory rate and temperature",
      "Personalized guidance",
      "Recommended actions",
      "Communicate results with a local health care professional",
    ],
    conditionsTitle: "What Vitals Check Measures",
    conditionsIntro:
      "We created Vitals Check for all children above the age of 1, including teens. Use it whenever your child is feeling unwell, or weekly to view trends and create a healthy baseline.",
    conditions: [
      { name: "Pulse / Heart Rate", description: "An elevated heart rate is often the body's earliest internal signal of physical stress, such as dehydration, high fever, or respiratory distress." },
      { name: "SpO2 / Blood Oxygen Saturation", description: "Provides an immediate, objective reading of how effectively a child's heart and lungs are delivering oxygen, the most reliable way to detect respiratory distress early." },
      { name: "Respiratory Rate / Breathing", description: "The most sensitive indicator of lung health, as an increased number of breaths per minute is often the body's first response to inflammation or airway narrowing." },
      { name: "Temperature / Fever Readings", description: "The most direct way to monitor the body's active immune response, showing whether an infection is intensifying or stabilizing." },
    ],
  },
];

export function getCheckPage(slug: string): CheckPageData | undefined {
  return CHECK_PAGES.find((c) => c.slug === slug);
}
