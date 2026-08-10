"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ASSURANCES = [
  {
    title: "Always Active",
    desc: "Get instant AI guidance in seconds, day or night.",
    icon: (
      <svg className="h-5 w-5 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
      </svg>
    ),
  },
  {
    title: "No Waiting Room",
    desc: "Skip the midnight emergency room trips for mild concerns.",
    icon: (
      <svg className="h-5 w-5 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Clear Answers",
    desc: "Understand symptoms instantly with visual guidance and scans.",
    icon: (
      <svg className="h-5 w-5 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function NightCare() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-white via-brand-sky/5 to-brand-white py-14 sm:py-0">
      {/* Background Image for screens larger than mobile */}
      <div className="absolute inset-0 hidden sm:block">
        <Image
          src="/images/home/hero-sleep.jpg"
          alt="A father smiling at his phone while his son sleeps beside him"
          fill
          sizes="100vw"
          className="object-cover object-[80%_center] lg:object-right"
          priority
        />
        {/* Soft light-gradient overlay to blend image with text on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-white via-brand-white/85 to-transparent" />
      </div>

      {/* Floating Desktop Reassurance Widget */}
      {/* <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.5 }}
        className="absolute right-[10%] top-[35%] z-20 hidden rounded-2xl border border-white/60 bg-white/80 p-4 shadow-2xl shadow-brand-navy/10 backdrop-blur-md lg:flex items-center gap-3 max-w-[280px]"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-sky">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </span>
        <div className="text-sm">
          <span className="block font-bold text-brand-navy">LIA AI is Active</span>
          <span className="block text-xs text-brand-slate">Reassurance in seconds, 24/7</span>
        </div>
      </motion.div> */}

      <div className="relative mx-auto max-w-7xl px-6 sm:py-16 lg:px-10 lg:py-20">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-md"
        >
          <motion.span variants={itemVariants} className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-slate">
            Always-On Reassurance
          </motion.span>
          <motion.h2 variants={itemVariants} className="font-heading mt-4 text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
            Because worry doesn&apos;t wait for office hours.
          </motion.h2>
          <motion.p variants={itemVariants} className="mt-5 text-base leading-relaxed text-brand-slate">
            From a late-night fever to a rash that won&apos;t explain itself,
            Little Angel is ready the moment you are — no waiting room, no
            guesswork.
          </motion.p>

          {/* Staggered Assurances list */}
          <ul className="mt-8 grid gap-4 sm:grid-cols-1">
            {ASSURANCES.map((item) => (
              <motion.li
                key={item.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-start gap-3 rounded-2xl border border-brand-navy/5 bg-brand-white/40 p-4 backdrop-blur-sm transition-all duration-300 hover:border-brand-sky/30 hover:bg-brand-white/80 hover:shadow-md hover:shadow-brand-sky/5 select-none"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-sky">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-brand-navy">{item.title}</h4>
                  <p className="mt-0.5 text-xs text-brand-slate">{item.desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Mobile-only relative image */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative mt-10 aspect-[3/2] w-full overflow-hidden rounded-3xl shadow-xl ring-1 ring-brand-navy/5 sm:hidden"
        >
          <Image
            src="/images/home/hero-sleep.jpg"
            alt="A father smiling at his phone while his son sleeps beside him"
            fill
            sizes="100vw"
            className="object-cover object-[65%_center]"
          />
        </motion.div>
      </div>
    </section>
  );
}
