"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M16.365 1.43c0 1.14-.462 2.15-1.217 2.91-.83.85-2.19 1.5-3.29 1.41-.14-1.1.44-2.24 1.19-2.98.83-.85 2.28-1.48 3.32-1.34zM20.6 17.05c-.53 1.22-.79 1.77-1.47 2.85-.95 1.51-2.29 3.39-3.95 3.4-1.47.02-1.85-.96-3.85-.95-2 .01-2.42.97-3.9.95-1.66-.02-2.93-1.72-3.88-3.23-2.66-4.22-2.94-9.17-1.3-11.81 1.17-1.87 3.01-2.97 4.74-2.97 1.76 0 2.86 1 4.32 1 1.4 0 2.26-1 4.32-1 1.5 0 3.1.82 4.24 2.24-3.73 2.04-3.13 7.36.73 9.52z" />
    </svg>
  );
}

const SOCIALS = [
  {
    label: "Twitter",
    href: "https://twitter.com",
    path: "M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1-1.5-1.6-4-1.7-5.6-.2-1 1-1.5 2.4-1.2 3.8C8.3 8.6 5 6.9 2.8 4.1c-.4.7-.6 1.4-.6 2.2 0 1.5.8 2.8 1.9 3.6-.7 0-1.4-.2-2-.5v.1c0 2.1 1.5 3.8 3.4 4.2-.6.2-1.3.2-1.9.1.5 1.7 2.1 2.9 4 3-1.5 1.2-3.4 1.9-5.3 1.9-.3 0-.7 0-1-.1 2 1.3 4.3 2 6.6 2 8 0 12.3-6.6 12.3-12.3v-.6c.9-.6 1.6-1.3 2.2-2.1z",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9c0-.3.2-.5.5-.5H14z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 7a5 5 0 110 10 5 5 0 010-10zm5.4-1.4a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 4c-2.2 0-2.5 0-3.4.1-.9 0-1.5.2-2 .4-.6.2-1 .5-1.5 1s-.7.9-1 1.5c-.2.5-.3 1.1-.4 2C3.6 9.9 3.6 10.2 3.6 12s0 2.1.1 3c0 .9.2 1.5.4 2 .2.6.5 1 1 1.5s.9.7 1.5 1c.5.2 1.1.3 2 .4.9 0 1.2.1 3 .1s2.1 0 3-.1c.9 0 1.5-.2 2-.4.6-.2 1-.5 1.5-1s.7-.9 1-1.5c.2-.5.3-1.1.4-2 0-.9.1-1.2.1-3s0-2.1-.1-3c0-.9-.2-1.5-.4-2-.2-.6-.5-1-1-1.5s-.9-.7-1.5-1c-.5-.2-1.1-.3-2-.4C14.1 4 13.8 4 12 4z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M6.9 8.4H4V19h2.9V8.4zM5.5 4C4.5 4 3.8 4.7 3.8 5.6c0 .9.7 1.6 1.7 1.6.9 0 1.6-.7 1.6-1.6C7.1 4.7 6.4 4 5.5 4zM20 12.7c0-2.9-1.5-4.3-3.6-4.3-1.6 0-2.4.9-2.8 1.6v-1.4H10.7c0 .8 0 8.4 0 10.4h2.9v-5.8c0-.3 0-.6.1-.9.2-.6.8-1.3 1.7-1.3 1.2 0 1.7.9 1.7 2.3V19H20v-6.3z",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-brand-white via-brand-sky/5 to-brand-sky/20">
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
            : { opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-brand-sky/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo-icon.png"
                alt="Little Angel Medical"
                width={36}
                height={32}
                className="h-8 w-auto"
              />
              <span className="font-heading text-lg font-bold text-brand-navy">
                Little Angel Medical
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-slate">
              We are developing AI-powered technology to inform and reassure
              parents and create a safer world for babies.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-brand-navy">
              Get the app
            </h3>
            <a
              href="#app"
              className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-brand-navy px-5 py-2.5 text-brand-white shadow-lg shadow-brand-navy/15 transition-transform hover:-translate-y-0.5 hover:bg-brand-navy/90"
            >
              <AppleIcon />
              <span className="flex flex-col leading-none">
                <span className="text-[10px] font-medium">
                  Download on the
                </span>
                <span className="text-base font-semibold">App Store</span>
              </span>
            </a>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-brand-navy">
              Medical Disclaimer
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-slate">
              The App is not a regulated medical device. It has not been
              licensed, cleared, approved or otherwise classified by Health
              Canada, the FDA, or other regulatory authority.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center gap-6 border-t border-brand-navy/10 pt-8 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy/70 ring-1 ring-brand-navy/10 transition-all hover:-translate-y-0.5 hover:bg-brand-sky/25 hover:text-brand-navy"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-brand-slate">
            <Link href="/terms" className="transition-colors hover:text-brand-navy">
              Terms of Use
            </Link>
            <span aria-hidden>|</span>
            <Link href="/privacy" className="transition-colors hover:text-brand-navy">
              Privacy Notice
            </Link>
            <span aria-hidden>|</span>
            <span>&copy; Little Angel Medical {year}. All rights reserved.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-navy text-brand-white shadow-lg shadow-brand-navy/20 transition-transform hover:-translate-y-1"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
