"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FOUNDERS, ADVISORY_BOARD, type TeamMember } from "@/data/team";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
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

function FounderCard({ member }: { member: TeamMember }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, boxShadow: "0 20px 40px -15px rgba(16,41,77,0.12)" }}
      className="flex flex-col items-center rounded-3xl border border-brand-navy/5 bg-brand-white p-8 text-center transition-all duration-300"
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-brand-gray ring-4 ring-brand-sky/15">
        <Image src={member.photo} alt={member.name} fill className="object-cover" sizes="96px" />
      </div>
      <h3 className="font-heading mt-5 text-lg font-bold text-brand-navy">{member.name}</h3>
      <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-sky">
        {member.role}
      </span>
      {member.bio && (
        <p className="mt-4 text-sm leading-relaxed text-brand-slate">{member.bio}</p>
      )}
    </motion.div>
  );
}

function AdvisorCard({ member }: { member: TeamMember }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4 }}
      className="flex items-center gap-4 rounded-3xl border border-brand-navy/5 bg-brand-white p-5 transition-all duration-300"
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-brand-gray ring-2 ring-brand-sky/15">
        <Image src={member.photo} alt={member.name} fill className="object-cover" sizes="64px" />
      </div>
      <div>
        <h3 className="font-heading text-base font-bold text-brand-navy">{member.name}</h3>
        <span className="text-sm text-brand-slate">{member.role}</span>
      </div>
    </motion.div>
  );
}

export default function TeamPage() {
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

        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-slate"
          >
            Founders &amp; Scientific Advisors
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl lg:text-6xl"
          >
            Meet the Little Angel Medical Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-slate"
          >
            The way we see it, the more you know, the better you can care for your child.
            That&apos;s why we developed the LAM Child Health App, relying on advanced
            artificial intelligence and machine learning, backed by clinical studies and
            medical expertise.
          </motion.p>
        </div>
      </section>

      {/* Founders */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-18">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            Founders
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-slate">
            A tight-knit collection of medical experts, engineers, business professionals,
            and parents — experts in the first beautiful moments of human life.
          </p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FOUNDERS.map((member) => (
            <FounderCard key={member.name} member={member} />
          ))}
        </motion.div>
      </section>

      {/* Scientific Advisory Board */}
      <section className="border-t border-brand-navy/5 bg-brand-gray/20 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
              Scientific Advisory Board
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-slate">
              Our patented technology is backed by clinical algorithms and validation
              studies in conjunction with board-certified doctors and physicians.
            </p>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ADVISORY_BOARD.map((member) => (
              <AdvisorCard key={member.name} member={member} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-14 text-center lg:px-10">
        <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
          Want to work with us?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-slate">
          We&apos;re always looking to connect with people who care about children&apos;s health.
        </p>
        <Link
          href="/#contact"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-navy px-8 py-3.5 text-sm font-bold text-brand-white shadow-lg shadow-brand-navy/15 transition-transform hover:-translate-y-0.5"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}
