"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

const FEATURES = [
  {
    id: "guided",
    name: "Guided Scans",
    badge: "Available Now",
    description: "Scan and track head growth over time instantly using your phone camera and smart AI guidance.",
    image: "/images/home/feature-guided-checks.jpg",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
        <circle cx="12" cy="10" r="4" />
        <path strokeLinecap="round" d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2z" />
        <path strokeLinecap="round" d="M12 14c-4 0-6 2-6 4v1" />
      </svg>
    ),
  },
  {
    id: "lia",
    name: "Talk to LIA",
    badge: "AI Assistant",
    description: "Consult your AI pediatric health assistant anytime to get immediate guidance and reassurance.",
    image: "/images/home/feature-talk-to-lia.jpg",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    id: "growth",
    name: "Growth Insights",
    badge: "Smart Charts",
    description: "Easily monitor percentile records, height, weight, and development details in visual charts.",
    image: "/images/home/feature-growth-insights.jpg",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: "care",
    name: "Daily Care Tracker",
    badge: "Reminders",
    description: "Stay organized by tracking medications, dosage timers, and key daily milestones.",
    image: "/images/home/feature-daily-care.jpg",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AppShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFeature, setActiveFeature] = useState(FEATURES[0]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = setTimeout(() => {
      const currentIndex = FEATURES.findIndex((f) => f.id === activeFeature.id);
      const nextIndex = (currentIndex + 1) % FEATURES.length;
      setActiveFeature(FEATURES[nextIndex]);
    }, 3000); // cycles every 3 seconds

    return () => clearTimeout(timer);
  }, [activeFeature, shouldReduceMotion]);

  return (
    <section id="app" className="relative scroll-mt-24 overflow-hidden bg-brand-white py-16 lg:py-20">
      {/* Glow mesh circles */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/3 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-brand-sky/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-2/3 h-[24rem] w-[24rem] rounded-full bg-brand-sky/5 blur-[100px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">

        {/* Features Interactive List */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="order-2 lg:order-1"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-slate">
            Explore the features
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
            Everything in one app.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-brand-slate">
            Take a look inside the Little Angel Medical Child Health app. Hover or tap on any feature card below to see it in action.
          </p>

          <ul className="mt-10 grid gap-4 relative">
            {FEATURES.map((feat) => {
              const isActive = feat.id === activeFeature.id;
              return (
                <motion.li
                  key={feat.id}
                  variants={itemVariants}
                  onClick={() => setActiveFeature(feat)}
                  onMouseEnter={() => !shouldReduceMotion && setActiveFeature(feat)}
                  className="relative flex cursor-pointer items-start gap-4 rounded-3xl p-5 transition-all duration-300 z-10 select-none"
                >
                  {/* Sliding active background indicator */}
                  {isActive && !shouldReduceMotion && (
                    <motion.div
                      layoutId="activeFeatureBg"
                      className="absolute inset-0 -z-10 rounded-3xl border border-brand-sky/30 bg-gradient-to-r from-brand-sky/10 to-brand-white shadow-md shadow-brand-sky/5"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}

                  {/* Static background outline when inactive */}
                  {!isActive && (
                    <div className="absolute inset-0 -z-10 rounded-3xl border border-brand-dark/5 bg-brand-white/50 opacity-100 transition-opacity duration-300" />
                  )}

                  {/* Icon Container with interactive scale spring bounce */}
                  <motion.div
                    animate={isActive && !shouldReduceMotion ? { scale: 1.1, rotate: [0, -5, 5, 0] } : { scale: 1, rotate: 0 }}
                    transition={{
                      scale: { type: "spring", stiffness: 400, damping: 12 },
                      rotate: { type: "keyframes", duration: 0.4, ease: "easeInOut" }
                    }}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${isActive ? "bg-brand-navy text-brand-sky" : "bg-brand-gray text-brand-slate"
                      }`}
                  >
                    {feat.icon}
                  </motion.div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className={`font-heading text-base font-bold transition-colors duration-300 ${isActive ? "text-brand-navy" : "text-brand-dark"
                        }`}>
                        {feat.name}
                      </h3>
                      <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider transition-colors duration-300 ${isActive ? "bg-brand-sky/25 text-brand-navy" : "bg-brand-gray text-brand-slate"
                        }`}>
                        {feat.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-slate">
                      {feat.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>

        {/* Dynamic Image Showcase with springy transition layout */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative w-full max-w-[300px]">
            {/* Ambient Shadow glow */}
            <div
              aria-hidden
              className="absolute inset-x-4 top-10 -z-10 h-[90%] rounded-[2.5rem] bg-brand-sky/25 blur-3xl opacity-80"
            />

            {/* Clean Rounded Image Showcase */}
            <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[2.5rem] shadow-[0_20px_50px_rgba(16,41,77,0.18)] ring-1 ring-brand-navy/10 bg-slate-50">
              <AnimatePresence>
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeFeature.image}
                    alt={activeFeature.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 280px, 300px"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
