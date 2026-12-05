"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon as AppMenuIcon, CHECK_ICON_PATHS } from "@/lib/check-icons";

const APP_MENU_ITEMS = [
  { label: "Flat Head Check", href: "/child-health-app/flat-head-check", icon: CHECK_ICON_PATHS["flat-head-check"] },
  { label: "Cough Check", href: "/child-health-app/cough-check", icon: CHECK_ICON_PATHS["cough-check"] },
  { label: "Skin Check", href: "/child-health-app/skin-rash-check", icon: CHECK_ICON_PATHS["skin-rash-check"] },
  { label: "Throat Check", href: "/child-health-app/throat-check", icon: CHECK_ICON_PATHS["throat-check"] },
  { label: "Vitals Check", href: "/child-health-app/vitals-fever-check", icon: CHECK_ICON_PATHS["vitals-fever-check"] },
  { label: "Trackers", href: "/child-health-app/trackers", icon: CHECK_ICON_PATHS.trackers },
  { label: "LIA", href: "/child-health-app/lia", icon: CHECK_ICON_PATHS.lia },
];

interface NavLink {
  label: string;
  href: string;
  children?: typeof APP_MENU_ITEMS;
}

const NAV_LINKS: NavLink[] = [
  { label: "Overview", href: "/#overview" },
  { label: "LAM App", href: "/child-health-app/flat-head-check", children: APP_MENU_ITEMS },
  { label: "Team", href: "/team" },
  { label: "Mission", href: "/mission" },
  // { label: "Our story", href: "/#story" },
  { label: "F.A.Q.s", href: "/faq" },
  { label: "Our Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("#overview");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAppOpen, setMobileAppOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    if (href.startsWith("/#")) {
      setActiveHash(href.substring(1));
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-navy/5 bg-brand-white px-4 shadow-[0_2px_20px_-8px_rgba(16,41,77,0.15)] sm:px-6 lg:px-8">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-6 px-1 py-3 lg:px-2">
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

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.children
              ? pathname.startsWith("/child-health-app")
              : link.href.includes("#")
                ? pathname === "/" && link.href.endsWith(activeHash)
                : pathname.startsWith(link.href);
            const isOpen = openDropdown === link.href;

            const linkEl = (
              <Link
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`group relative flex items-center gap-1 pb-1.5 text-sm font-semibold tracking-wide transition-colors ${isActive
                    ? "text-brand-navy"
                    : "text-brand-slate hover:text-brand-navy"
                  }`}
              >
                {link.label}
                {link.children && <ChevronIcon open={isOpen} />}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-sky transition-transform duration-200 ${isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                    }`}
                />
              </Link>
            );

            if (!link.children) {
              return <div key={link.href}>{linkEl}</div>;
            }

            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {linkEl}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full z-50 mt-4 w-72 -translate-x-1/2 rounded-3xl border border-white/60 bg-brand-white p-2.5 shadow-[0_20px_50px_-12px_rgba(16,41,77,0.25)]"
                    >
                      {link.children.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => handleLinkClick(item.href)}
                          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-sky/10"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gray text-brand-navy">
                            <AppMenuIcon path={item.icon} />
                          </span>
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <Link
          href="/contact"
          onClick={() => handleLinkClick("/contact")}
          className="hidden shrink-0 rounded-full bg-brand-navy px-6 py-2.5 text-sm font-semibold text-brand-white transition-transform hover:-translate-y-0.5 lg:inline-block"
        >
          Contact us
        </Link>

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
              className={`h-0.5 w-6 rounded-full bg-brand-navy transition-transform ${isMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-brand-navy transition-opacity ${isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-brand-navy transition-transform ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
            />
          </div>
        </button>
      </div>

      {isMenuOpen && (
        <nav className="absolute left-4 right-4 top-[calc(100%+0.5rem)] max-h-[calc(100vh-5rem)] overflow-y-auto flex flex-col gap-1 rounded-3xl border border-brand-navy/10 bg-brand-white px-5 py-4 shadow-xl lg:hidden">
          {NAV_LINKS.map((link) => {
            const isActive = link.children
              ? pathname.startsWith("/child-health-app")
              : link.href.includes("#")
                ? pathname === "/" && link.href.endsWith(activeHash)
                : pathname.startsWith(link.href);

            if (!link.children) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`rounded-md px-2 py-2.5 text-sm font-semibold tracking-wide ${isActive
                      ? "bg-brand-gray text-brand-navy"
                      : "text-brand-slate"
                    }`}
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <div key={link.href}>
                <div
                  className={`flex w-full items-center justify-between rounded-md text-sm font-semibold tracking-wide ${isActive ? "bg-brand-gray text-brand-navy" : "text-brand-slate"
                    }`}
                >
                  <Link
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="flex-1 px-2 py-2.5"
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileAppOpen((open) => !open)}
                    aria-expanded={mobileAppOpen}
                    aria-label="Toggle LAM App submenu"
                    className="px-3 py-2.5"
                  >
                    <ChevronIcon open={mobileAppOpen} />
                  </button>
                </div>
                <AnimatePresence>
                  {mobileAppOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-2 mt-1 flex flex-col gap-0.5 border-l border-brand-navy/10 pl-4">
                        {link.children.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              handleLinkClick(item.href);
                              setMobileAppOpen(false);
                            }}
                            className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm font-medium text-brand-slate"
                          >
                            <AppMenuIcon path={item.icon} />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <Link
            href="/contact"
            onClick={() => handleLinkClick("/contact")}
            className="mt-2 rounded-full bg-brand-navy px-6 py-2.5 text-center text-sm font-semibold text-brand-white"
          >
            Contact us
          </Link>
        </nav>
      )}
    </header>
  );
}
