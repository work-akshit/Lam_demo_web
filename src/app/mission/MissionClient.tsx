"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface Pillar {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const PILLARS: Pillar[] = [
  {
    title: "Empowerment",
    desc: "We equip parents with screening tools to understand their child's health changes early and act with confidence.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.25">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.105 6.58l.707.707m12.376 7.07l.707.707M12 3v1.5m0 15V21m-6.364-3.636l.707-.707m11.314-11.314l.707-.707" />
      </svg>
    ),
  },
  {
    title: "Accessible Expertise",
    desc: "We bridge the gap between symptoms and office visits, reducing midnight emergency room trips for mild concerns.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.25">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Clinical Integrity",
    desc: "Our algorithms are pilot-tested, built alongside board-certified physicians, and meet high clinical standards.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.25">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Data Security",
    desc: "Child health information is 100% private, fully encrypted, owned by families, and never sold to advertisers.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.25">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
];

const TIMELINE = [
  {
    year: "2018",
    title: "Company Founded",
    desc: "Little Angel Medical is incorporated in Montréal, Québec, with a core mission to leverage technology to support pediatric care.",
  },
  {
    year: "2020",
    title: "AI & Clinical Pilot Studies",
    desc: "We initiate pilot studies and train our computer vision algorithms on thousands of pediatric head shape development images under physician supervision.",
  },
  {
    year: "2022",
    title: "LAM App Release",
    desc: "We launch the LAM Child Health App on the App Store, introducing the Flat Head Check, tummy time trackers, and baby growth charts.",
  },
  {
    year: "2026",
    title: "Expanding Pediatric Support",
    desc: "Expanding our suite to include advanced AI screening for Coughs, Rashes, Sore Throats, and Vitals, supported by LIA triage assistant.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function MissionClient() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
      {/* Our Story section */}
      <section className="py-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              Our Story
            </h2>
            <div className="mt-6 space-y-6 text-base leading-relaxed text-brand-slate">
              <p>
                Founded in <strong>Montréal, Canada in 2018</strong>, Little Angel Medical was born out of a simple, universal truth: parenting is filled with beautiful milestones, but also moments of deep worry. When a baby is sick or developing asynchronously, waiting for an appointment or browsing online can amplify stress.
              </p>
              <p>
                We set out to change that by building an AI-powered pediatric health assistant that fits right in your pocket. By combining state-of-the-art computer vision, audio analysis, and large language models with rigorous clinical expertise, we create tools that offer immediate, screening-grade clarity at home.
              </p>
              <p>
                Today, our suite of checks—including Flat Head Check, Cough Check, and LIA virtual triage chatbot—helps parents monitor developmental trends securely, enabling them to make timely, confident decisions and share verified records directly with their family pediatricians.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-4xl border border-brand-navy/5 bg-gradient-to-br from-brand-sky/15 via-brand-sky/5 to-brand-white p-8 shadow-lg shadow-brand-sky/5 text-center"
            >
              <div className="font-heading text-6xl font-extrabold text-brand-navy">2018</div>
              <div className="mt-2 text-xs font-bold uppercase tracking-widest text-brand-sky">
                Founded in Montréal, QC
              </div>
              <div className="mt-8 border-t border-brand-navy/10 pt-6">
                <div className="text-2xl font-bold text-brand-navy">100% Secure</div>
                <div className="mt-1 text-sm text-brand-slate">
                  Parent-owned, clinically integrated child health tools.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Pillars section */}
      <section className="mt-20 border-t border-brand-navy/5 pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            Our Core Values
          </h2>
          <p className="mt-4 text-base text-brand-slate">
            Every feature we design, algorithm we train, and policy we draft is grounded in these four fundamental pillars.
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 20px 40px -15px rgba(16,41,77,0.08)" }}
              className="flex flex-col rounded-3xl border border-brand-navy/5 bg-brand-white p-6 shadow-sm transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-sky/10 text-brand-sky">
                {pillar.icon}
              </div>
              <h3 className="font-heading mt-5 text-lg font-bold text-brand-navy">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate">{pillar.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Milestone Timeline */}
      <section className="mt-20 border-t border-brand-navy/5 pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            Our Journey
          </h2>
          <p className="mt-4 text-base text-brand-slate">
            How we developed our AI technologies and clinical support over the years.
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Vertical timeline center line */}
          <div className="absolute left-4.5 top-0 bottom-0 w-0.5 bg-brand-sky/35 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-12">
            {TIMELINE.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={milestone.year} className="relative flex flex-col sm:flex-row sm:justify-between">
                  {/* Timeline dot */}
                  <div className="absolute left-4.5 top-1.5 z-10 flex h-6.5 w-6.5 items-center justify-center rounded-full bg-brand-white ring-4 ring-brand-sky sm:left-1/2 sm:-translate-x-1/2">
                    <div className="h-2 w-2 rounded-full bg-brand-navy" />
                  </div>

                  {/* Left Side (Even items on desktop, else placeholder) */}
                  <div className={`pl-12 sm:w-[45%] sm:pl-0 ${isEven ? "sm:text-right" : "sm:invisible sm:h-0 sm:overflow-hidden"}`}>
                    {isEven && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="font-heading text-xl font-black text-brand-sky">{milestone.year}</span>
                        <h3 className="font-heading mt-1 text-lg font-bold text-brand-navy">{milestone.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-slate">{milestone.desc}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Side (Odd items on desktop, else placeholder) */}
                  <div className={`pl-12 sm:w-[45%] sm:pl-0 ${!isEven ? "sm:text-left" : "sm:invisible sm:h-0 sm:overflow-hidden"}`}>
                    {!isEven && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="font-heading text-xl font-black text-brand-sky">{milestone.year}</span>
                        <h3 className="font-heading mt-1 text-lg font-bold text-brand-navy">{milestone.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-slate">{milestone.desc}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Footer Card */}
      <section className="mt-20 overflow-hidden rounded-4xl bg-gradient-to-br from-brand-sky/15 to-brand-sky/5 p-8 text-center border border-brand-navy/5 shadow-md sm:p-12">
        <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
          Empowering the next generation
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-brand-slate">
          Learn more about our scientific advisory board and the clinical studies validating our baby head shape algorithms.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/team"
            className="rounded-full bg-brand-navy px-8 py-3 text-sm font-bold text-brand-white shadow-lg shadow-brand-navy/15 hover:bg-brand-navy/90"
          >
            Meet the Team
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-brand-white border border-brand-navy/10 px-8 py-3 text-sm font-bold text-brand-navy hover:bg-brand-gray/5"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
