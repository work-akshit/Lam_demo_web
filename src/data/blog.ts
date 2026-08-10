export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  category: "AI Health" | "Growth Guides" | "Parenting Tips";
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "understanding-baby-head-growth-percentiles",
    title: "Understanding Baby Head Growth Percentiles",
    excerpt: "What do head circumference growth curves mean, and when should you track them? A complete pediatrician guide.",
    category: "Growth Guides",
    date: "August 6, 2026",
    readTime: "5 min read",
    image: "/images/lifestyle/mother-playing-with-baby.png",
    author: {
      name: "Dr. Sarah Mitchell, MD",
      role: "Board-Certified Pediatrician",
      avatar: "/logo-icon.png",
    },
    content: `
Head circumference tracking is a critical part of infant health monitoring. In the first year of a baby's life, their brain grows faster than at any other time. Tracking this growth helps pediatricians ensure that brain development is proceeding normally.

### What are Percentiles?
Percentiles compare your child's head size to a standardized database of healthy babies of the same age and gender. For instance, if your baby is in the **75th percentile**, it means their head circumference is larger than 75% of babies their age, and smaller than 25%.

It is important to remember that percentiles are not grades. A baby in the 10th percentile is not "healthier" or "less healthy" than one in the 90th. What matters most is the **consistency** of growth along their established percentile curve.

### What is Microcephaly and Macrocephaly?
* **Microcephaly:** When a baby's head circumference is significantly smaller than average (below the 3rd percentile).
* **Macrocephaly:** When a baby's head circumference is significantly larger than average (above the 97th percentile).

While these terms sound alarming, they are often just natural variations. Many babies with large or small heads are perfectly healthy and are simply following family genetics. However, sudden jumps or drops in percentiles warrant medical review.

### How AI Can Help Track Growth
With modern AI pediatric applications like **Little Angel**, parents can perform guided checks at home. By utilizing your smartphone's camera, the app captures 3D head dimensions and maps them onto World Health Organization (WHO) growth charts. This provides parents with immediate reassurance and high-quality records to share with their pediatrician during routine checkups.

Always consult your child's doctor if you have concerns about head shape or growth.
    `,
  },
  {
    slug: "lia-ai-pediatrician-guide-for-parents",
    title: "How AI Assistants Support Modern Pediatric Care",
    excerpt: "Meet LIA — your 24/7 AI pediatric assistant. Learn how artificial intelligence is helping reassure parents and track symptoms.",
    category: "AI Health",
    date: "July 28, 2026",
    readTime: "4 min read",
    image: "/images/lifestyle/grandmother-grandson-using-app.png",
    author: {
      name: "Alex Rivera",
      role: "Lead Pediatric AI Engineer",
      avatar: "/logo-icon.png",
    },
    content: `
Parenting is full of questions, especially in the middle of the night. "Is this rash normal?" "Should I go to the emergency room for a 101°F fever?" 

Artificial Intelligence is stepping up to provide parents with instant, clinically-informed reassurance. Assistants like **LIA** are designed to bridge the gap between late-night worry and morning office hours.

### The Role of an AI Pediatric Assistant
AI assistants do not replace doctors. Instead, they serve as a first line of information. LIA uses advanced natural language processing trained on pediatric clinical guidelines to:
1. **Explain Symptoms:** Translate complex medical definitions into friendly, actionable advice.
2. **Determine Urgency:** Assess if symptoms warrant immediate emergency attention or if they can be monitored at home.
3. **Organize Records:** Maintain timelines of symptoms, temperatures, and medications.

### Safety First: Data Privacy & Accuracy
When dealing with children's health data, security is paramount. Little Angel ensures that all chat records and uploaded photos are fully encrypted end-to-end. LIA's advice is closely audited by a board of pediatric advisors to ensure compliance with medical standards.

By utilizing AI, parents can eliminate late-night search engine panic and get focused, logical advice when they need it most.
    `,
  },
  {
    slug: "how-to-establish-healthy-infant-sleep-routine",
    title: "Pediatric Tips for a Healthy Infant Sleep Routine",
    excerpt: "Help your baby sleep better with these proven, pediatrician-backed bedtime routines and tips.",
    category: "Parenting Tips",
    date: "July 15, 2026",
    readTime: "6 min read",
    image: "/images/lifestyle/mother-and-baby-laughing.png",
    author: {
      name: "Dr. Sarah Mitchell, MD",
      role: "Board-Certified Pediatrician",
      avatar: "/logo-icon.png",
    },
    content: `
A sleeping baby is a happy baby — and means happy parents! Establishing healthy sleep hygiene early on sets the stage for your child's physical and mental development.

### When to Start a Sleep Routine
Most pediatricians recommend starting a structured bedtime routine around **6 to 8 weeks** of age. Before this, newborns have irregular circadian rhythms and sleep on demand. By two months, they begin responding to external cues like light, sound, and comfort patterns.

### Bedtime Cues
Create a sequence of relaxing events that signal bedtime is approaching:
* **A Warm Bath:** Helps relax muscles and lower core body temperature, which triggers sleepiness.
* **Dim the Lights:** Stimulates the natural production of melatonin, the sleep hormone.
* **White Noise:** Mimics the soothing sounds of the womb and blocks out household background noise.
* **Bedtime Story or Song:** A quiet, predictable activity that reinforces family bonding.

### The Power of Drowsy but Awake
One of the most important habits is putting your baby down in their crib when they are **drowsy but still awake**. This teaches them how to self-soothe. If they fall asleep in your arms and wake up in a different place (the crib), they may feel startled and cry out for reassurance.

Utilize tracking apps like Little Angel to log sleep periods and identify patterns. Understanding your baby's sleep curves can help you adjust nap times and optimize their nightly schedule.
    `,
  },
  {
    slug: "spotting-early-ear-infections-with-smart-imaging",
    title: "Spotting Early Ear Infections With Smart Imaging",
    excerpt: "How otoscope camera attachments and AI analysis spot ear drums issues early at home.",
    category: "AI Health",
    date: "June 30, 2026",
    readTime: "4 min read",
    image: "/images/lifestyle/mother-checking-childs-forehead.png",
    author: {
      name: "Alex Rivera",
      role: "Lead Pediatric AI Engineer",
      avatar: "/logo-icon.png",
    },
    content: `
Ear infections (otitis media) are one of the most common reasons parents visit the pediatrician, especially during cold and flu season. Fluid buildup behind the eardrum can cause sharp pain, fevers, and fussiness.

### Why Ear Infections Occur in Children
Children's Eustachian tubes are shorter, narrower, and more horizontal than those of adults. This makes it incredibly easy for bacteria or fluid to become trapped in the middle ear during a cold.

### How Smart Otoscopes are Changing Care
Traditionally, checking an ear required a doctor's otoscope. Today, smart home otoscopes equipped with high-definition cameras connect directly to your smartphone. 

By capturing a video of the tympanic membrane (eardrum), home monitoring software can:
* **Analyze Redness and Swelling:** Match eardrum coloration with databases of healthy and infected ears.
* **Detect Fluid Levels:** Identify signs of fluid pressure or bulging eardrums.
* **Share Records with Pediatricians:** Send the video directly to your doctor's portal to get a prescription without leaving your house.

Little Angel is developing camera-assisted ear scans to add to our home screening features, saving families unnecessary clinic visits while keeping children comfortable.
    `
  }
];
