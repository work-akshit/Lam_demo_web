"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
  category: "General App" | "Health Checks" | "Privacy & Security";
}

const FAQ_DATA: FAQItem[] = [
  {
    category: "General App",
    question: "What is the Little Angel Medical (LAM) App?",
    answer: "The LAM app is an AI-powered pediatric health monitoring tool designed to assist parents in tracking their child's development and assessing common health concerns directly from their smartphone. It serves as a digital health companion, giving parents peace of mind and useful screening tools.",
  },
  {
    category: "General App",
    question: "Does the app replace a doctor or provide medical diagnoses?",
    answer: "No. The LAM app is not a regulated medical device and has not been licensed, cleared, or approved by Health Canada, the FDA, or any other regulatory authority. The screenings, trackers, and insights are for educational and informational purposes only. It is not a substitute for professional clinical judgment, diagnosis, or treatment. In any emergency or serious medical situation, always seek immediate professional medical attention.",
  },
  {
    category: "General App",
    question: "What is LIA?",
    answer: "LIA is our integrated AI-powered pediatric triage assistant. Operating like a virtual triage nurse, LIA guides parents through symptom-based conversations and asks structured questions to provide personalized, data-driven recommendations, helping you decide whether to monitor symptoms at home, contact your pediatrician, or seek urgent care.",
  },
  {
    category: "Health Checks",
    question: "What is the Flat Head Check?",
    answer: "The Flat Head Check is an AI-powered screening tool designed for babies aged 0 to 12 months. Since a baby's skull is soft and malleable during the first year, flat areas can develop quickly. Parents capture a brief video from the top of the baby's head, and our patented AI analyzes the shape in seconds to detect flat spots or abnormal development patterns (such as plagiocephaly, brachycephaly, and scaphocephaly). It provides severity measurements and suggests simple, step-by-step repositioning exercises.",
  },
  {
    category: "Health Checks",
    question: "How does the Cough Check work?",
    answer: "Cough Check uses advanced audio-based AI technology to analyze the sound of your child's cough. By recording the cough, the app assesses its characteristics to help parents understand the type of cough (e.g., dry, wet, barking) and make an informed decision on whether it requires a visit to the pediatrician.",
  },
  {
    category: "Health Checks",
    question: "What other health checks are available in the app?",
    answer: "In addition to Flat Head Check and Cough Check, the LAM app includes: Skin Check (analyzes photos of skin rashes or lesions for assessment), Throat Check (assesses sore throats to distinguish between common colds and potential infections), and Vitals Check (monitors key vital signs like heart rate, temperature, respiratory rate, and blood oxygen levels without requiring external wearables).",
  },
  {
    category: "Privacy & Security",
    question: "Is my child's data secure and private?",
    answer: "Yes, absolutely. We prioritize your family's data privacy and security. The app is tested and 100% secure. All health data, photos, and video assessments are encrypted, stored privately, and never sold to third-party advertisers. You are the only person who can access your child's records, and you can delete your data at any time.",
  },
  {
    category: "Privacy & Security",
    question: "Can I share my child's health logs with a pediatrician?",
    answer: "Yes. The app maintains a secure digital log of all your assessments, checks, and vital history over time. You can easily share these detailed reports directly with your pediatrician or healthcare professional during office visits, helping them make more informed clinical decisions.",
  },
];

const CATEGORIES = ["All", "General App", "Health Checks", "Privacy & Security"] as const;

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
        isOpen
          ? "border-brand-sky bg-brand-sky/5 shadow-[0_12px_30px_-10px_rgba(132,210,229,0.2)]"
          : "border-brand-navy/5 bg-brand-white hover:border-brand-sky/40 hover:shadow-[0_8px_20px_-8px_rgba(16,41,77,0.06)]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-bold text-brand-navy sm:px-8 sm:py-6"
      >
        <span>{item.question}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 transition-transform duration-300 ${
            isOpen ? "rotate-180 bg-brand-sky/20 text-brand-navy" : "text-brand-slate"
          }`}
        >
          <svg
            className="h-4.5 w-4.5 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border-t border-brand-navy/5 px-6 pb-6 pt-4 text-sm leading-relaxed text-brand-slate sm:px-8 sm:pb-8">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqClient() {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Filter FAQs based on category and search query
  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((faq) => {
      const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setOpenIndex(null); // Reset open accordion when changing tabs
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
      {/* Search Bar */}
      <div className="relative mx-auto max-w-xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4.5 text-brand-slate">
          <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.25">
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search questions (e.g. data security, flat head)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-full border border-brand-navy/10 bg-brand-white py-4 pl-12 pr-12 text-sm text-brand-navy shadow-md shadow-brand-navy/5 outline-hidden transition-all placeholder:text-brand-slate focus:border-brand-sky focus:ring-4 focus:ring-brand-sky/15"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 flex items-center pr-4 text-brand-slate hover:text-brand-navy"
            aria-label="Clear search query"
          >
            <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Categories Tabs */}
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleCategoryChange(category)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all ${
              activeCategory === category
                ? "bg-brand-navy text-brand-white shadow-md shadow-brand-navy/10"
                : "bg-brand-gray/40 text-brand-slate hover:bg-brand-navy/5 hover:text-brand-navy"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <motion.div
        layout="position"
        className="mt-12 flex flex-col gap-4"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <AnimatePresence mode="popLayout">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((item, index) => (
              <motion.div
                key={item.question}
                layout="position"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <AccordionItem
                  item={item}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-brand-navy/5 bg-brand-white px-8 py-14 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky">
                <svg
                  className="h-6 w-6 fill-none stroke-current"
                  viewBox="0 0 24 24"
                  strokeWidth="2.25"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <h3 className="font-heading mt-5 text-lg font-bold text-brand-navy">
                No matching questions found
              </h3>
              <p className="mt-2 text-sm text-brand-slate">
                We couldn&apos;t find any FAQs matching &quot;{searchQuery}&quot;. Please try a
                different search term or clear the filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-6 rounded-full bg-brand-navy px-6 py-2.5 text-sm font-semibold text-brand-white shadow-md shadow-brand-navy/15 hover:bg-brand-navy/90"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Still Have Questions? Section */}
      <section className="mt-20 overflow-hidden rounded-4xl bg-gradient-to-br from-brand-navy to-brand-navy/95 p-8 text-center text-brand-white shadow-xl shadow-brand-navy/20 sm:p-12">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">Still have questions?</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brand-white/80">
          Can&apos;t find the answer you&apos;re looking for? Reach out to our friendly support team
          and we&apos;ll get back to you as soon as possible.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-brand-white px-7 py-3 text-sm font-bold text-brand-navy shadow-md hover:bg-brand-gray/90"
          >
            Contact Support
          </Link>
          <a
            href="mailto:info@littleangelmedical.com"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-white/20 px-7 py-3 text-sm font-bold text-brand-white hover:bg-brand-white/5"
          >
            <svg
              className="h-4.5 w-4.5 fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2.25"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
            info@littleangelmedical.com
          </a>
        </div>
      </section>
    </div>
  );
}
