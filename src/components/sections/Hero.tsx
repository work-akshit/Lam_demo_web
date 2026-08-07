"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

const headingLine: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.05 },
  },
};

const headingWord: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.55, ease: EASE_OUT } },
};

const HEADING_LINES = [
  ["Child", "health"],
  ["assessment", "tools", "in"],
  ["the", "palm", "of", "your", "hand"],
];

const SPARKLES = [
  { top: "18%", left: "6%", size: 6, delay: 0 },
  { top: "38%", left: "2%", size: 4, delay: 0.8 },
  { top: "62%", left: "9%", size: 5, delay: 1.6 },
  { top: "12%", left: "48%", size: 4, delay: 1.1 },
  { top: "82%", left: "38%", size: 5, delay: 0.4 },
];

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M16.365 1.43c0 1.14-.462 2.15-1.217 2.91-.83.85-2.19 1.5-3.29 1.41-.14-1.1.44-2.24 1.19-2.98.83-.85 2.28-1.48 3.32-1.34zM20.6 17.05c-.53 1.22-.79 1.77-1.47 2.85-.95 1.51-2.29 3.39-3.95 3.4-1.47.02-1.85-.96-3.85-.95-2 .01-2.42.97-3.9.95-1.66-.02-2.93-1.72-3.88-3.23-2.66-4.22-2.94-9.17-1.3-11.81 1.17-1.87 3.01-2.97 4.74-2.97 1.76 0 2.86 1 4.32 1 1.4 0 2.26-1 4.32-1 1.5 0 3.1.82 4.24 2.24-3.73 2.04-3.13 7.36.73 9.52z" />
    </svg>
  );
}

function LaurelIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={`h-8 w-5 ${flip ? "-scale-x-100" : ""}`}
    >
      <path d="M18 2C10 6 6 14 8 24c1.2 6 5 12 5 12" strokeLinecap="round" />
      {[6, 12, 18, 24, 30].map((y) => (
        <path
          key={y}
          d={`M${9 + y * 0.05} ${y} C ${16 + y * 0.05} ${y - 3}, ${18 + y * 0.05} ${y - 6}, ${17 + y * 0.05} ${y - 9}`}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M3 17l5-5 4 4 7-9" />
      <path d="M15 6h6v6" />
    </svg>
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const float = (delay = 0) =>
    shouldReduceMotion
      ? undefined
      : {
          y: [0, -10, 0],
          transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay },
        };

  return (
    <section id="overview" className="relative scroll-mt-24 overflow-hidden">
      <motion.div
        aria-hidden
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.15, 1] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[-6rem] top-1/4 h-72 w-72 rounded-full bg-brand-sky/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.6, 0.3, 0.6], scale: [1, 1.2, 1] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="pointer-events-none absolute right-[-4rem] top-8 h-80 w-80 rounded-full bg-brand-sky/25 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={
          shouldReduceMotion ? undefined : { opacity: [0.4, 0.7, 0.4] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-navy/10 blur-3xl"
      />

      {!shouldReduceMotion &&
        SPARKLES.map((s, i) => (
          <motion.span
            key={i}
            aria-hidden
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1, 0.6] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: s.delay,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute hidden rounded-full bg-brand-sky sm:block"
            style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
          />
        ))}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <h1 className="font-heading text-4xl font-bold leading-[1.15] text-brand-navy sm:text-5xl lg:text-[3.4rem]">
            {HEADING_LINES.map((words, lineIndex) => (
              <motion.span
                key={lineIndex}
                variants={headingLine}
                className="block"
              >
                {words.map((word, wordIndex) => (
                  <span
                    key={wordIndex}
                    className="inline-block overflow-hidden pb-1 align-bottom"
                  >
                    <motion.span
                      variants={headingWord}
                      className="inline-block"
                    >
                      {word}
                      {wordIndex < words.length - 1 ? " " : ""}
                    </motion.span>
                  </span>
                ))}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-brand-slate lg:mx-0"
          >
            Track growth, complete guided health checks, monitor milestones,
            manage medications, and get personalized health insights with{" "}
            <span className="relative inline-flex items-center gap-1.5 font-semibold text-brand-navy">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-sky opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-sky" />
              </span>
              LIA
            </span>{" "}
            — your AI-powered pediatric health assistant.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <motion.a
              href="#app"
              whileHover={{ y: -3, boxShadow: "0 16px 30px -10px rgba(16,41,77,0.45)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 rounded-full bg-brand-navy px-5 py-2.5 text-brand-white shadow-lg shadow-brand-navy/15"
            >
              <AppleIcon />
              <span className="flex flex-col leading-none">
                <span className="text-[10px] font-medium">
                  Download on the
                </span>
                <span className="text-base font-semibold">App Store</span>
              </span>
            </motion.a>

            <motion.div
              whileHover={{ y: -3 }}
              className="flex items-center gap-2 rounded-full border border-brand-navy/15 bg-brand-white/70 px-4 py-2.5 text-brand-navy"
            >
              <LaurelIcon />
              <span className="text-sm font-semibold leading-tight">
                Trusted by
                <br />
                Parents Everywhere
              </span>
              <LaurelIcon flip />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
          className="relative order-first mx-auto aspect-[4/5] w-full max-w-md lg:order-none lg:mx-0 lg:aspect-auto lg:h-[560px] lg:max-w-none"
        >
          <Image
            src="/images/home-hero-new.png"
            alt="A mother tenderly holding her baby"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-contain object-bottom drop-shadow-2xl lg:object-[right_bottom]"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.1 }}
            className="hidden lg:block"
          >
            <motion.div
              animate={float(0)}
              className="absolute -left-8 top-10 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl shadow-brand-navy/10 backdrop-blur-md"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-sky/25 text-brand-navy">
                <SparkleIcon />
              </span>
              <span className="text-sm leading-tight text-brand-navy">
                <span className="block font-semibold">Hi, I&apos;m LIA</span>
                <span className="block text-brand-slate">
                  Ask me anything, anytime
                </span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.35 }}
            className="hidden lg:block"
          >
            <motion.div
              animate={float(1.2)}
              className="absolute -left-4 bottom-20 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl shadow-brand-navy/10 backdrop-blur-md"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                <GrowthIcon />
              </span>
              <span className="text-sm leading-tight text-brand-navy">
                <span className="block font-semibold">Head growth</span>
                <span className="block text-brand-slate">On track this month</span>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#app"
        aria-hidden
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-brand-navy/40 sm:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
          Scroll
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.a>
    </section>
  );
}
