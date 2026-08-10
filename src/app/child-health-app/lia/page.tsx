"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AppleIcon, CheckIcon, MISC_ICON_PATHS } from "@/lib/check-icons";

const FEATURES = [
  {
    title: "Guided Symptom Chat",
    description:
      "LIA asks clear, focused questions based on your child's age, symptoms, and medical context — no endless searching or guessing.",
    icon: MISC_ICON_PATHS.chat,
  },
  {
    title: "Data-Integrated Assessment",
    description:
      "It incorporates temperature trends, vitals, and even image-based health Checks (like Skin Check for rashes or Cough Check sounds) to strengthen accuracy.",
    icon: MISC_ICON_PATHS.sparkles,
  },
  {
    title: "Highly Specific, Personalized Information",
    description:
      "Instead of broad advice, LIA provides a focused list of likely conditions, ranked and explained in plain language, with clear reasoning behind every suggestion.",
    icon: MISC_ICON_PATHS.award,
  },
  {
    title: "Clear Next Steps",
    description:
      "Decide whether to monitor at home, book a pediatric visit, seek urgent care, or go to the ER — based on structured risk assessment.",
    icon: MISC_ICON_PATHS.check,
  },
];

const CAPABILITIES = [
  "Chat through symptoms in minutes.",
  "Combine real health data with structured triage.",
  "Receive targeted guidance on which health Checks can provide added insights.",
  "Make confident decisions about your child's care.",
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function ChatBubble({ from, text, delay }: { from: "lia" | "user"; text: string; delay: number }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
          from === "lia"
            ? "rounded-tl-sm bg-brand-gray text-brand-navy"
            : "rounded-tr-sm bg-brand-navy text-brand-white"
        }`}
      >
        {text}
      </div>
    </motion.div>
  );
}

export default function LiaPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="flex-1 bg-brand-white">
      {/* Hero */}
      <section className="relative overflow-hidden py-12 lg:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-brand-sky/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* <Link
              href="/#app"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-navy/70 transition-colors hover:text-brand-navy"
            >
              <svg className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to LAM App
            </Link> */}

            <span className="mt-6 block text-xs font-semibold uppercase tracking-[0.25em] text-brand-slate">
              LAM Child Health App
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl">
              Meet LIA — Your Personalized Pediatric Triage Assistant
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-brand-slate">
              When your child is sick, it can get confusing trying to navigate through all the information out
              there. That&apos;s why we made LIA, the AI healthcare chatbot inside the LAM Child Health App.
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-brand-slate">
              It&apos;s like texting with a pediatric triage nurse who asks the right questions, then uses real
              health data to help you understand what to do next.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#download"
                className="flex items-center gap-2.5 rounded-full bg-brand-navy px-5 py-2.5 text-brand-white shadow-lg shadow-brand-navy/15 transition-transform hover:-translate-y-0.5"
              >
                <AppleIcon />
                <span className="flex flex-col leading-none">
                  <span className="text-[10px] font-medium">Download on the</span>
                  <span className="text-base font-semibold">App Store</span>
                </span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div
              aria-hidden
              className="absolute inset-x-6 top-8 -z-10 h-[85%] rounded-[2.5rem] bg-brand-sky/30 blur-3xl opacity-70"
            />
            <div className="relative flex flex-col gap-3 rounded-[2.5rem] border border-white/60 bg-white/80 p-6 shadow-[0_20px_50px_-12px_rgba(16,41,77,0.25)] backdrop-blur-md">
              <div className="flex items-center gap-2.5 border-b border-brand-navy/5 pb-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-sky opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-sky" />
                </span>
                <span className="text-sm font-bold text-brand-navy">LIA</span>
                <span className="text-xs text-brand-slate">Pediatric triage assistant</span>
              </div>

              <ChatBubble from="lia" text="Hi! I heard your little one isn't feeling well. What symptoms are you noticing?" delay={0.2} />
              <ChatBubble from="user" text="She has a fever and a cough that sounds like barking." delay={0.5} />
              <ChatBubble from="lia" text="Got it. A barking cough with fever can point to croup. Want to run Vitals Check to confirm her temperature trend?" delay={0.8} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* How LIA helps */}
      <section className="border-y border-brand-navy/5 bg-brand-gray/20 py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-[0_25px_50px_-15px_rgba(16,41,77,0.25)] lg:mx-0">
            <Image
              src="/images/lifestyle/grandmother-grandson-using-app.png"
              alt="A grandmother and grandson looking at the LAM app together on a phone"
              fill
              sizes="(min-width: 1024px) 380px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">How LIA Helps</h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate">
              When symptoms appear, LIA guides you step-by-step through a structured conversation. As you answer, it
              narrows in on the most relevant possibilities and combines your responses with data from Trackers,
              Vitals Check, and other health Checks to generate a highly specific list of possible diagnoses and
              next steps.
            </p>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-18">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            Recommendations, Assessments, and More
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-slate">
            Not sure which health Checks are needed when your little one is sick? LIA will guide you, making a
            stressful time just a little bit easier to manage.
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(16,41,77,0.12)" }}
              className="rounded-3xl border border-brand-navy/5 bg-brand-white p-6 transition-all duration-300"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-navy text-brand-sky">
                <CheckIcon path={feature.icon} className="h-5 w-5" />
              </span>
              <h3 className="font-heading mt-4 text-base font-bold text-brand-navy">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Capabilities checklist */}
      <section className="border-t border-brand-navy/5 bg-brand-gray/20 py-14 lg:py-18">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <h2 className="font-heading text-center text-2xl font-bold text-brand-navy sm:text-3xl">
            It takes more than a list to see the full picture
          </h2>
          <p className="mt-3 text-center text-base leading-relaxed text-brand-slate">With LIA, you can:</p>

          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mt-8 grid gap-3 rounded-3xl border border-brand-navy/5 bg-brand-white p-6 sm:grid-cols-2 lg:p-8"
          >
            {CAPABILITIES.map((item) => (
              <motion.div key={item} variants={cardVariants} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckIcon path={MISC_ICON_PATHS.check} className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium leading-relaxed text-brand-navy">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section id="download" className="scroll-mt-24 mx-auto max-w-3xl px-6 py-14 text-center lg:px-10">
        <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
          Talk to LIA anytime, day or night.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-slate">
          We are developing AI-powered technology to inform and reassure parents and create a safer world for
          babies.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#download"
            className="flex items-center gap-2.5 rounded-full bg-brand-navy px-5 py-2.5 text-brand-white shadow-lg shadow-brand-navy/15 transition-transform hover:-translate-y-0.5"
          >
            <AppleIcon />
            <span className="flex flex-col leading-none">
              <span className="text-[10px] font-medium">Download on the</span>
              <span className="text-base font-semibold">App Store</span>
            </span>
          </a>
          <Link
            href="/team"
            className="rounded-full border border-brand-navy/15 px-6 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy/5"
          >
            Meet the Team
          </Link>
        </div>
      </section>
    </main>
  );
}
