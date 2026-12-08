"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import LangSwitch from "@/components/LangSwitch";
import { ChevronDownIcon } from "@/components/icons";
import { hrefFor, mainNav, partnerNav, type LinkKey } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import logo from "@/assets/lam-logo.png";
import throatIcon from "@/assets/icons/circle-throat.png";
import headIcon from "@/assets/icons/circle-head.png";
import coughIcon from "@/assets/icons/circle-cough.png";
import skinIcon from "@/assets/icons/circle-skin.png";
import vitalsIcon from "@/assets/icons/circle-vitals.png";

// The app's round check icons, shown beside each check in the "Checks" dropdown.
const menuIcons: Partial<Record<LinkKey, StaticImageData>> = {
  throatCheck: throatIcon,
  headCheck: headIcon,
  coughCheck: coughIcon,
  skinCheck: skinIcon,
  vitalsCheck: vitalsIcon,
};

type NavLink = { label: string; href: string; key?: LinkKey };
type NavItem = NavLink & { key: LinkKey; children?: NavLink[] };

/** Main nav with translated labels and language-aware hrefs. */
const buildNav = (locale: Locale, t: Dictionary, items = mainNav): NavItem[] =>
  items.map(({ key, children }) => ({
    key,
    label: t.links[key],
    href: hrefFor(key, locale),
    children: children?.map((c) => ({ key: c, label: t.links[c], href: hrefFor(c, locale) })),
  }));

/** Desktop dropdown ("Checks ▾", "About ▾") */
type DropMenuProps = { id: string; label: string; items: NavLink[]; current: LinkKey };

function DropMenu({ id, label, items, current }: DropMenuProps) {
  const active = items.some((item) => item.key === current);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="nav__menu" ref={ref}>
      <button
        type="button"
        className={active ? "nav__trigger is-active" : "nav__trigger"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDownIcon width={14} height={14} />
      </button>
      {open && (
        <ul id={id} className="nav__dropdown">
          {items.map((item) => {
            const icon = item.key && menuIcons[item.key];
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-current={item.key === current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {icon && <Image className="nav__icon" src={icon} alt="" width={28} height={28} />}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Mobile menu panel (always mounted so it can animate in and out) */
type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  nav: NavItem[];
  /** Last link: "For Partners →" (parents) or "← Back to parents" (partners) */
  endLink: NavLink;
  /** Pinned at the bottom: App Store badge (parents) or Book a pilot (partners) */
  cta: ReactNode;
  current: LinkKey;
  t: Dictionary;
};

function MobileMenu({ open, onClose, nav, endLink, cta, current, t }: MobileMenuProps) {
  // which sub-list is expanded (one at a time)
  const [openSub, setOpenSub] = useState<LinkKey | null>(null);
  let i = 0;
  const stagger = (): CSSProperties => ({ "--i": i++ }) as CSSProperties;

  return (
    <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
      <nav aria-label={t.header.mobileNavAria}>
        {nav.map((item) =>
          item.children ? (
            <div key={item.key} className="mobile-menu__item" style={stagger()}>
              <button
                type="button"
                className="mobile-menu__link"
                aria-expanded={openSub === item.key}
                aria-controls={`mobile-${item.key}`}
                onClick={() => setOpenSub((v) => (v === item.key ? null : item.key))}
              >
                {item.label}
                <ChevronDownIcon width={18} height={18} />
              </button>
              <div id={`mobile-${item.key}`} className="mobile-menu__sub" data-open={openSub === item.key}>
                <div inert={openSub !== item.key}>
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      className="mobile-menu__link"
                      href={child.href}
                      aria-current={child.key === current ? "page" : undefined}
                      onClick={onClose}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div key={item.key} className="mobile-menu__item" style={stagger()}>
              <a
                className="mobile-menu__link"
                href={item.href}
                aria-current={item.key === current ? "page" : undefined}
                onClick={onClose}
              >
                {item.label}
              </a>
            </div>
          ),
        )}
        <div className="mobile-menu__item" style={stagger()}>
          <a className="mobile-menu__link" href={endLink.href} onClick={onClose}>
            {endLink.label}
          </a>
        </div>
        <div className="mobile-menu__item mobile-menu__cta" style={stagger()}>
          {cta}
        </div>
      </nav>
    </div>
  );
}

type HeaderProps = {
  locale: Locale;
  t: Dictionary;
  /** Nav item to mark as the current page. */
  current?: LinkKey;
  /** This page's path without the language prefix, so EN | FR stays on the same page. */
  path?: string;
  /** "partners": the For Partners tab (own sub-nav, Book a pilot instead of the App Store badge). */
  theme?: "partners";
};

export default function Header({ locale, t, current = "home", path = "/", theme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isPartners = theme === "partners";
  const nav = buildNav(locale, t, isPartners ? partnerNav : mainNav);
  const endLink = isPartners
    ? { label: `← ${t.header.backToParents}`, href: localePath(locale) }
    : { label: `${t.links.partners} →`, href: hrefFor("partners", locale) };
  const pilotHref = hrefFor("bookPilot", locale);

  // Spec: white header, with its bottom line (and a soft shadow) once the page is scrolled.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A soft pill that glides to whichever menu item the pointer is over.
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const movePill = (e: ReactPointerEvent<HTMLElement>) => {
    const nav = navRef.current;
    const pill = pillRef.current;
    const item = (e.target as HTMLElement).closest<HTMLElement>(".nav > a, .nav__trigger");
    if (!nav || !pill || !item || !nav.contains(item)) return;
    const box = item.getBoundingClientRect();
    const navBox = nav.getBoundingClientRect();
    pill.style.setProperty("--x", `${box.left - navBox.left}px`);
    pill.style.setProperty("--w", `${box.width}px`);
    pill.dataset.show = "true";
  };
  const hidePill = () => {
    if (pillRef.current) pillRef.current.dataset.show = "false";
  };

  // While the menu is open: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1240) setMenuOpen(false); // matches the header breakpoint in home.css
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled || menuOpen}>
      <div className="wrap site-header__bar">
        <div className="site-header__brand">
          <Link href={localePath(locale)} aria-label={t.common.homeAria} className="site-header__logo">
            <Image src={logo} alt={t.common.logoAlt} preload />
          </Link>
          {/* Spec: on the Partners tab, "For Partners" in Inter 14px after a thin divider */}
          {isPartners && (
            <a className="site-header__tab" href={hrefFor("partners", locale)} aria-current={current === "partners" ? "page" : undefined}>
              {t.links.partners}
            </a>
          )}
        </div>

        <nav
          ref={navRef}
          className="nav"
          aria-label={isPartners ? t.header.partnersNavAria : t.header.mainNavAria}
          onPointerOver={movePill}
          onPointerLeave={hidePill}
        >
          <span ref={pillRef} className="nav__pill" data-show="false" aria-hidden="true" />
          {nav.map((item) =>
            item.children ? (
              <DropMenu
                key={item.key}
                id={`${item.key}-menu`}
                label={item.label}
                items={item.children}
                current={current}
              />
            ) : (
              <a key={item.key} href={item.href} aria-current={item.key === current ? "page" : undefined}>
                {item.label}
              </a>
            ),
          )}
          <a className="nav__partners" href={endLink.href}>
            {endLink.label}
          </a>
        </nav>

        <div className="site-header__actions">
          <LangSwitch locale={locale} label={t.common.languageAria} path={path} variant="toggle" />
          {isPartners ? (
            <a className="btn btn--sm hdr-badge" href={pilotHref}>
              {t.links.bookPilot}
            </a>
          ) : (
            <AppStoreBadge t={t.common} size="sm" className="hdr-badge" />
          )}
          <button
            className="burger"
            type="button"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="burger__lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        nav={nav}
        endLink={endLink}
        cta={
          isPartners ? (
            <a className="btn" href={pilotHref}>
              {t.links.bookPilot}
            </a>
          ) : (
            <AppStoreBadge t={t.common} />
          )
        }
        current={current}
        t={t}
      />
    </header>
  );
}
