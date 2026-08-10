"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AppleIcon, CheckIcon, MISC_ICON_PATHS } from "@/lib/check-icons";
import type { CheckPageData } from "@/data/checks";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function CheckPageLayout({ data }: { data: CheckPageData }) {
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
              {data.eyebrow}
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl">
              {data.heroTitle}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-brand-slate">
              {data.heroDescription}
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-brand-slate">
              {data.heroSecondary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#app-download"
                className="flex items-center gap-2.5 rounded-full bg-brand-navy px-5 py-2.5 text-brand-white shadow-lg shadow-brand-navy/15 transition-transform hover:-translate-y-0.5"
              >
                <AppleIcon />
                <span className="flex flex-col leading-none">
                  <span className="text-[10px] font-medium">Download on the</span>
                  <span className="text-base font-semibold">App Store</span>
                </span>
              </a>
              <span className="rounded-full border border-brand-navy/15 bg-brand-white/70 px-4 py-2.5 text-sm font-semibold text-brand-navy">
                For ages {data.ageRange}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-sm items-center justify-center py-4 sm:max-w-md lg:max-w-lg"
          >
            <div
              aria-hidden
              className="absolute inset-x-6 top-6 -z-10 h-[85%] rounded-[3rem] bg-brand-sky/30 blur-3xl opacity-70"
            />

            <div className="relative w-[70%] max-w-[280px] sm:max-w-[310px] lg:max-w-[330px]">
              <Image
                src={data.screenshotCapture}
                alt={data.screenshotCaptureAlt}
                width={620}
                height={970}
                priority
                sizes="(min-width: 1024px) 330px, (min-width: 640px) 310px, 70vw"
                className="h-auto w-full drop-shadow-[0_25px_45px_rgba(16,41,77,0.28)]"
              />
            </div>

            {data.screenshotResult && (
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-1 bottom-0 w-[50%] max-w-[220px] sm:-right-4 sm:max-w-[240px] lg:-right-8 lg:max-w-[260px]"
              >
                <Image
                  src={data.screenshotResult}
                  alt={data.screenshotResultAlt ?? ""}
                  width={620}
                  height={970}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 240px, 50vw"
                  className="h-auto w-full drop-shadow-[0_25px_45px_rgba(16,41,77,0.28)]"
                />
              </motion.div>
            )}

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-1 top-2 flex items-center gap-2 rounded-2xl border border-white/60 bg-white px-3.5 py-2 shadow-lg shadow-brand-navy/10 sm:-left-4 sm:px-4 sm:py-2.5"
            >
              <CheckIcon path={MISC_ICON_PATHS.check} className="h-4 w-4 shrink-0 text-emerald-500" />
              <span className="text-xs font-bold text-brand-navy">Results in seconds</span>
            </motion.div>

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute right-0 top-6 flex items-center gap-2 rounded-2xl border border-white/60 bg-white px-3.5 py-2 shadow-lg shadow-brand-navy/10 sm:px-4 sm:py-2.5"
            >
              <CheckIcon path={MISC_ICON_PATHS.shield} className="h-4 w-4 shrink-0 text-brand-navy" />
              <span className="text-xs font-bold text-brand-navy">Clinically validated</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Created for band */}
      <section className="border-y border-brand-navy/5 bg-brand-gray/20 py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-[0_25px_50px_-15px_rgba(16,41,77,0.25)] lg:mx-0">
            <Image
              src={data.lifestyleImage}
              alt={data.lifestyleAlt}
              fill
              sizes="(min-width: 1024px) 380px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            {data.createdForParagraphs.map((p, i) => (
              <p key={i} className="mt-3 text-base leading-relaxed text-brand-slate first:mt-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-18">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            How {data.navLabel} Works
          </h2>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="mt-14 grid gap-6 sm:grid-cols-3"
        >
          {data.steps.map((step, i) => (
            <motion.div
              key={step.label}
              variants={cardVariants}
              className="relative rounded-3xl border border-brand-navy/5 bg-brand-white p-6"
            >
              <span className="font-heading text-3xl font-bold text-brand-sky/50">
                0{i + 1}
              </span>
              <h3 className="font-heading mt-3 text-lg font-bold text-brand-navy">{step.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {data.howItWorksParagraphs.length > 1 && (
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-brand-slate">
            {data.howItWorksParagraphs[1]}
          </p>
        )}
      </section>

      {/* Benefits */}
      <section className="border-t border-brand-navy/5 bg-brand-gray/20 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              Why Parents Use {data.navLabel}
            </h2>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mt-14 grid gap-6 sm:grid-cols-2"
          >
            {data.benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(16,41,77,0.12)" }}
                className="rounded-3xl border border-brand-navy/5 bg-brand-white p-6 transition-all duration-300"
              >
                <h3 className="font-heading text-base font-bold text-brand-navy">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* App features checklist */}
      <section className="mx-auto max-w-4xl px-6 py-14 lg:px-10 lg:py-18">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            {data.navLabel} App Features
          </h2>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="mt-10 grid gap-3 rounded-3xl border border-brand-navy/5 bg-brand-white p-6 sm:grid-cols-2 lg:p-8"
        >
          {data.features.map((feature) => (
            <motion.div key={feature} variants={cardVariants} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckIcon path={MISC_ICON_PATHS.check} className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-medium leading-relaxed text-brand-navy">{feature}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Conditions */}
      <section className="border-t border-brand-navy/5 bg-brand-gray/20 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              {data.conditionsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate">{data.conditionsIntro}</p>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-2"
          >
            {data.conditions.map((condition) => (
              <motion.div
                key={condition.name}
                variants={cardVariants}
                className="rounded-3xl border border-brand-navy/5 bg-brand-white p-6"
              >
                <h3 className="font-heading text-base font-bold text-brand-navy">{condition.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">{condition.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="mx-auto max-w-4xl px-6 py-12 text-center lg:px-10">
        <h3 className="font-heading text-xl font-bold text-brand-navy">
          Patented technology, tested by parents and doctors
        </h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: MISC_ICON_PATHS.award, label: "Reviewed by scientific experts" },
            { icon: MISC_ICON_PATHS.users, label: "Tested by independent groups of parents" },
            { icon: MISC_ICON_PATHS.shield, label: "Patented technology" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-3 rounded-3xl border border-brand-navy/5 bg-brand-white p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-sky/15 text-brand-navy">
                <CheckIcon path={badge.icon} className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-brand-navy">{badge.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="app-download" className="scroll-mt-24 mx-auto max-w-3xl px-6 py-14 text-center lg:px-10">
        <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
          Learn why we made the LAM App
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-slate">
          We are developing AI-powered technology to inform and reassure parents and create a safer world for babies.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#app-download"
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
