"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "App Support & Feedback",
  "Scientific & Medical Advisory",
  "Business & Partnerships",
  "Other",
];

export default function ContactClient() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSubmittedEmail(formData.email);
    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({
      name: "",
      email: "",
      subject: "General Inquiry",
      message: "",
    });
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedEmail("");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Contact info & Map */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand-navy">Get In Touch</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-slate">
              Have questions about our AI pediatric checkers or interested in collaboration? Feel free to contact our Montreal headquarters.
            </p>
          </div>

          {/* Details Cards */}
          <div className="grid gap-4 sm:grid-cols-1">
            {/* Email Card */}
            <div className="flex items-start gap-4 rounded-3xl border border-brand-navy/5 bg-brand-white p-5 shadow-xs transition-all duration-300 hover:border-brand-sky/30 hover:shadow-md hover:shadow-brand-sky/5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-sky/10 text-brand-sky">
                <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.25">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold text-brand-navy">Email Us</h4>
                <a href="mailto:info@littleangelmedical.com" className="mt-1 block text-sm text-brand-sky hover:underline font-medium">
                  info@littleangelmedical.com
                </a>
              </div>
            </div>

            {/* Address Card */}
            <div className="flex items-start gap-4 rounded-3xl border border-brand-navy/5 bg-brand-white p-5 shadow-xs transition-all duration-300 hover:border-brand-sky/30 hover:shadow-md hover:shadow-brand-sky/5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-sky/10 text-brand-sky">
                <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.25">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25gA7.5 7.5 0 1119.5 10.5z" />
                </svg>
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold text-brand-navy">Montréal HQ</h4>
                <p className="mt-1 text-sm leading-relaxed text-brand-slate">
                  1155 Rue Metcalfe, Suite 1588<br />
                  Montréal, QC H3B 2V6, Canada
                </p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="flex items-start gap-4 rounded-3xl border border-brand-navy/5 bg-brand-white p-5 shadow-xs transition-all duration-300 hover:border-brand-sky/30 hover:shadow-md hover:shadow-brand-sky/5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-sky/10 text-brand-sky">
                <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.25">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold text-brand-navy">Operating Hours</h4>
                <p className="mt-1 text-sm text-brand-slate">
                  Monday – Friday: 9:00 AM – 5:00 PM EST
                </p>
              </div>
            </div>
          </div>

          {/* Stylized Vector Map Locator */}
          <div className="relative overflow-hidden rounded-4xl border border-brand-navy/5 bg-gradient-to-br from-brand-sky/20 to-brand-white p-6 shadow-md select-none aspect-video flex flex-col justify-between">
            <div className="absolute inset-0 opacity-[0.18]" style={{
              backgroundImage: "radial-gradient(#10294d 1.5px, transparent 1.5px)",
              backgroundSize: "18px 18px"
            }} />
            
            {/* Pulsing Locator Indicator */}
            <div className="absolute left-[58%] top-[46%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <span className="absolute inline-flex h-12 w-12 rounded-full bg-brand-sky/40 animate-ping" />
              <span className="absolute inline-flex h-7 w-7 rounded-full bg-brand-sky/60 animate-pulse" />
              <span className="relative z-10 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-navy text-brand-white shadow-md ring-2 ring-brand-white">
                <svg className="h-2.5 w-2.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                </svg>
              </span>
            </div>

            <div className="relative z-10 flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60">HQ Locator</span>
            </div>
            
            <div className="relative z-10 self-start bg-brand-white/80 backdrop-blur-xs border border-brand-navy/5 px-4 py-2.5 rounded-2xl shadow-xs">
              <span className="block text-xs font-bold text-brand-navy">Little Angel Medical HQ</span>
              <span className="block text-[10px] text-brand-slate">Montréal, Québec, Canada</span>
            </div>
          </div>
        </div>

        {/* Right Column: Contact form / Success message */}
        <div className="lg:col-span-7">
          <div className="rounded-4xl border border-brand-navy/5 bg-brand-white p-6 shadow-md sm:p-10 min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-brand-navy">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full rounded-full border border-brand-navy/10 bg-brand-white px-5 py-3.5 text-sm text-brand-navy outline-hidden transition-all placeholder:text-brand-slate focus:border-brand-sky focus:ring-4 focus:ring-brand-sky/15"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-brand-navy">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full rounded-full border border-brand-navy/10 bg-brand-white px-5 py-3.5 text-sm text-brand-navy outline-hidden transition-all placeholder:text-brand-slate focus:border-brand-sky focus:ring-4 focus:ring-brand-sky/15"
                      />
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-bold text-brand-navy">
                      Subject
                    </label>
                    <div className="relative">
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full appearance-none rounded-full border border-brand-navy/10 bg-brand-white px-5 py-3.5 pr-10 text-sm text-brand-navy outline-hidden transition-all focus:border-brand-sky focus:ring-4 focus:ring-brand-sky/15"
                      >
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-5 text-brand-slate">
                        <svg className="h-4.5 w-4.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-brand-navy">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can we help you?"
                      className="w-full rounded-3xl border border-brand-navy/10 bg-brand-white px-5 py-4 text-sm text-brand-navy outline-hidden transition-all placeholder:text-brand-slate focus:border-brand-sky focus:ring-4 focus:ring-brand-sky/15 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={shouldReduceMotion ? {} : { y: -2 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                    className="flex w-full items-center justify-center rounded-full bg-brand-navy py-4 text-sm font-bold text-brand-white shadow-lg shadow-brand-navy/15 transition-all duration-300 disabled:opacity-70 disabled:pointer-events-none hover:bg-brand-navy/95"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="h-4 w-4 animate-spin stroke-current" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending message...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  className="flex flex-col items-center justify-center text-center p-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  {/* Animated Success Checkmark */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.75">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  <h3 className="font-heading mt-6 text-2xl font-bold text-brand-navy">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-slate">
                    Thank you for reaching out to Little Angel Medical. We have logged your request. A support team member will follow up with you at <strong>{submittedEmail}</strong> shortly.
                  </p>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 rounded-full border border-brand-navy/10 bg-brand-white px-7 py-3 text-sm font-bold text-brand-navy shadow-xs transition-colors hover:bg-brand-gray/5"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
