"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AppleIcon, CheckIcon, CHECK_ICON_PATHS, MISC_ICON_PATHS } from "@/lib/check-icons";

const TRACKERS = [
  {
    name: "Tummy Time Tracker",
    age: "0–12 months",
    icon: MISC_ICON_PATHS.faceSmile,
    description:
      "Track tummy time and monitor your baby's head health progress week by week. It's easy-to-use, private, tested and 100% secure. Use it alongside Flat Head Check to monitor your progress.",
    screenshot: "/images/app-screenshots/LAM-Child-Health-App-Tummy-Time-Tracker-Screenshot-scaled.png",
    screenshotAlt: "LAM app Tummy Time tracker showing a live session timer and a weekly duration chart",
  },
  {
    name: "Growth Chart Tracker",
    age: "0–12 months",
    icon: CHECK_ICON_PATHS.trackers,
    description:
      "Track your child's height, weight, and head circumference. Compare your child's measurements with age-based health and nutrition guidelines to identify potential growth concerns early.",
    screenshot: "/images/app-screenshots/LAM-Child-Health-App-Growth-Chart-Screenshot-scaled.png",
    screenshotAlt: "LAM app Growth tracker showing height, weight and head size charted against percentile curves",
  },
  {
    name: "Milestones Tracker",
    age: "0–5 years",
    icon: MISC_ICON_PATHS.flag,
    description:
      "Track age-appropriate milestones across all developmental areas (motor, language, social, cognitive). Feel confident your child is making progress on speech, potty training, and more.",
    screenshot: "/images/app-screenshots/LAM-Child-Health-App-Milestones-Tracker-Screenshot-scaled.png",
    screenshotAlt: "LAM app Milestones tracker showing completion percentages by age and a checklist of skills",
  },
  {
    name: "Medication Tracker",
    age: "All ages",
    icon: MISC_ICON_PATHS.beaker,
    description:
      "From acetaminophen for fever control, to antibiotics when your child has an infection, Med Tracker helps quickly log medication names, dosing, and schedules, with reminders so you never miss a dose.",
    screenshot: "/images/app-screenshots/LAM-Child-Health-App-Medication-Tracker-Screenshot-scaled.png",
    screenshotAlt: "LAM app Med Tracker showing a weekly dosing schedule and medication progress calendar",
  },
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

export default function TrackersPage() {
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
            className="text-center lg:text-left"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-brand-slate">
              LAM Child Health App
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl">
              Trackers: Milestones, Tummy Time, Medication &amp; More
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-slate lg:mx-0">
              Today, both moms and dads are striving to stay involved and make thoughtful choices about their
              child&apos;s health and overall well-being. As a parent, it&apos;s natural to worry — we understand,
              because we&apos;re parents too. That&apos;s why we built health tracking tools that parents actually
              need, to help you take control and ease your fears every step of the way.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-sm items-center justify-center py-4 sm:max-w-md"
          >
            <div
              aria-hidden
              className="absolute inset-x-6 top-6 -z-10 h-[85%] rounded-[3rem] bg-brand-sky/30 blur-3xl opacity-70"
            />
            <div className="relative w-[70%] max-w-[280px] sm:max-w-[310px]">
              <Image
                src="/images/app-screenshots/LAM-Child-Health-App-Milestones-Tracker-Screenshot-scaled.png"
                alt="LAM app Milestones tracker showing completion percentages by age and a checklist of skills"
                width={620}
                height={970}
                priority
                sizes="(min-width: 640px) 310px, 70vw"
                className="h-auto w-full drop-shadow-[0_25px_45px_rgba(16,41,77,0.28)]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Created for band */}
      <section className="border-y border-brand-navy/5 bg-brand-gray/20 py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-[0_25px_50px_-15px_rgba(16,41,77,0.25)] lg:order-2 lg:mx-0">
            <Image
              src="/images/lifestyle/Mother-and-toddler-daughter-hugging-LAM.webp"
              alt="Mother hugging her toddler daughter"
              fill
              sizes="(min-width: 1024px) 380px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="text-center lg:order-1 lg:text-left">
            <p className="text-base leading-relaxed text-brand-slate">
              Every milestone, tummy-time session, and dose of medicine adds up to a bigger picture of your
              child&apos;s health. Trackers keep it all organized in one place so nothing slips through the
              cracks — and you always have the full story to share with your pediatrician.
            </p>
          </div>
        </div>
      </section>

      {/* Tracker cards */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-18">
        <div className="flex flex-col gap-16 lg:gap-24">
          {TRACKERS.map((tracker, i) => (
            <motion.div
              key={tracker.name}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
            >
              <motion.div variants={cardVariants} className="relative mx-auto w-full max-w-[280px] sm:max-w-[300px] lg:mx-0">
                <div
                  aria-hidden
                  className="absolute inset-x-6 top-6 -z-10 h-[85%] rounded-[3rem] bg-brand-sky/25 blur-3xl opacity-70"
                />
                <Image
                  src={tracker.screenshot}
                  alt={tracker.screenshotAlt}
                  width={600}
                  height={913}
                  sizes="(min-width: 1024px) 300px, 280px"
                  className="h-auto w-full drop-shadow-[0_25px_45px_rgba(16,41,77,0.25)]"
                />
              </motion.div>

              <motion.div variants={cardVariants} className="text-center lg:text-left">
                <div className="flex items-center justify-center gap-4 lg:justify-start">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-navy text-brand-sky">
                    <CheckIcon path={tracker.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-brand-sky/20 px-3 py-1 text-xs font-bold text-brand-navy">
                    {tracker.age}
                  </span>
                </div>
                <h3 className="font-heading mt-5 text-2xl font-bold text-brand-navy">{tracker.name}</h3>
                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-slate lg:mx-0">
                  {tracker.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-brand-navy/5 bg-brand-gray/20 py-14 text-center lg:py-18">
        <div className="mx-auto max-w-2xl px-6 lg:px-10">
          <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
            Peace of Mind is Just a Download Away
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-slate">
            Gain the peace of mind you deserve and the support your little one needs. Download the LAM Child Health
            App today and feel confident you&apos;re giving your baby the healthiest start possible.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2.5 rounded-full bg-brand-navy px-5 py-2.5 text-brand-white shadow-lg shadow-brand-navy/15 transition-transform hover:-translate-y-0.5"
            >
              <AppleIcon />
              <span className="flex flex-col leading-none">
                <span className="text-[10px] font-medium">Download on the</span>
                <span className="text-base font-semibold">App Store</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
