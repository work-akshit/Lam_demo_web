"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

export default function CtaBand() {
  const shouldReduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-brand-white to-brand-sky/15 py-24"
    >
      {/* Mesh dot background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #10294d 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <motion.div
        aria-hidden
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand-sky/15 blur-[100px]"
      />
      <motion.div
        aria-hidden
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.15, 0.3, 0.15], scale: [1, 1.15, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-sky/10 blur-[80px]"
      />

      <div className="relative mx-auto px-6 text-center lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl font-bold text-brand-navy sm:text-4xl">
            Give your family peace of mind.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-brand-slate">
            Be first to know when Little Angel launches new scans and features
            for your child&apos;s health.
          </p>
        </motion.div>

        <div className="mx-auto mt-10 max-w-md min-h-[64px]">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-3.5 sm:flex-row sm:gap-2.5"
              >
                <div className="relative w-full">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-brand-navy/15 bg-brand-navy/5 px-6 py-3.5 text-sm text-brand-navy placeholder:text-brand-navy/40 focus:border-brand-sky focus:bg-white focus:outline-none transition-all duration-300 shadow-sm"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.02, boxShadow: "0 10px 25px -5px rgba(16,41,77,0.15)" }}
                  whileTap={{ scale: 0.98 }}
                  className="shrink-0 rounded-full bg-brand-navy px-8 py-3.5 text-sm font-bold text-brand-white shadow-lg shadow-brand-navy/10 transition-all duration-300"
                >
                  Notify Me
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-emerald-500/30 bg-emerald-50/80 px-6 py-5 text-emerald-800 shadow-xl shadow-brand-navy/5 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="font-bold text-base text-emerald-900">You&apos;re on the list!</p>
                  <p className="text-sm mt-1 text-emerald-700/80">Thank you for subscribing. We will keep you updated.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
