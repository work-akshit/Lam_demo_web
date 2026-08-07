"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "LAM App", href: "#app" },
  { label: "Team", href: "#team" },
  { label: "Mission", href: "#mission" },
  { label: "Our story", href: "#story" },
  { label: "F.A.Q.s", href: "#faqs" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [activeHref, setActiveHref] = useState(NAV_LINKS[0].href);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-[28px] border border-white/60 bg-white/70 px-5 py-3 shadow-[0_8px_30px_-12px_rgba(16,41,77,0.25)] backdrop-blur-md lg:px-7">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo-icon.png"
            alt="Little Angel Medical"
            width={40}
            height={36}
            className="h-9 w-auto"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-lg font-bold text-brand-navy">
              Little Angel
            </span>
            <span className="font-heading text-[10px] font-semibold tracking-[0.35em] text-brand-slate">
              MEDICAL
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`group relative pb-1.5 text-sm font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-brand-navy"
                    : "text-brand-navy/70 hover:text-brand-navy"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-sky transition-transform duration-200 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="hidden shrink-0 rounded-full bg-brand-navy px-6 py-2.5 text-sm font-semibold text-brand-white transition-transform hover:-translate-y-0.5 lg:inline-block"
        >
          Contact us
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brand-navy lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-6 rounded-full bg-brand-navy transition-transform ${
                isMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-brand-navy transition-opacity ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-brand-navy transition-transform ${
                isMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {isMenuOpen && (
        <nav className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-3xl border border-white/60 bg-white/90 px-5 py-4 shadow-lg backdrop-blur-md lg:hidden">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setIsMenuOpen(false);
                }}
                className={`rounded-md px-2 py-2.5 text-sm font-semibold tracking-wide ${
                  isActive
                    ? "bg-brand-gray text-brand-navy"
                    : "text-brand-navy/70"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 rounded-full bg-brand-navy px-6 py-2.5 text-center text-sm font-semibold text-brand-white"
          >
            Contact us
          </a>
        </nav>
      )}
    </header>
  );
}
