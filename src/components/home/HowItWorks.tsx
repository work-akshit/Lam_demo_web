"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import SplitTitle from "@/components/motion/SplitTitle";
import type { Dictionary } from "@/i18n/get-dictionary";
import screen1 from "@/assets/home/step-1-lia-symptoms.webp";
import screen2 from "@/assets/home/step-2-throat-check.webp";
import screen3 from "@/assets/home/step-3-result.webp";
import screen4 from "@/assets/home/step-4-timeline.webp";
import photo1 from "@/assets/home/how-1-comforting-toddler.webp";
import photo2 from "@/assets/home/how-2-checking-daughter.webp";
import photo3 from "@/assets/home/how-3-family-doctor.webp";
import photo4 from "@/assets/home/how-4-feeling-better.webp";

// Images per step, in the same order as the dictionary's `how.steps` (text comes from there).
// `fit`: the screen's shape differs a little from the frame, so show it whole (no crop).
const media: { screen: StaticImageData; photo: StaticImageData; fit?: boolean }[] = [
  { screen: screen1, photo: photo1, fit: true },
  { screen: screen2, photo: photo2 },
  { screen: screen3, photo: photo3 },
  { screen: screen4, photo: photo4 },
];

// Where the "reading line" sits in the viewport. On phones the pinned art strip
// covers the top of the screen, so the line sits lower.
const DESKTOP_LINE = 0.5;
const MOBILE_LINE = 0.725;
const mobileQuery = "(max-width: 900px)";

export default function HowItWorks({ t }: { t: Dictionary["how"] }) {
  const steps = t.steps.map((text, i) => ({ ...text, ...media[i] }));
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  // While a click/keyboard jump is smooth-scrolling, hold the chosen step so the
  // images don't flick through every step in between.
  const lockUntil = useRef(0);
  const syncRef = useRef<() => void>(() => {});

  // Active step = the last step whose top has passed the reading line.
  // Measured on every scroll frame (4 rects, cheap), so it is always correct,
  // however fast the user scrolls or flicks back and forth.
  useEffect(() => {
    const mq = window.matchMedia(mobileQuery);
    let raf = 0;
    let unlockTimer: ReturnType<typeof setTimeout> | undefined;

    const sync = () => {
      raf = 0;
      // Progress rail: fills down the step list up to the reading line (CSS var, no re-render).
      const list = listRef.current;
      if (list && !mq.matches) {
        const r = list.getBoundingClientRect();
        const p = (window.innerHeight * DESKTOP_LINE - r.top) / r.height;
        list.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      }
      const wait = lockUntil.current - performance.now();
      if (wait > 0) {
        clearTimeout(unlockTimer);
        unlockTimer = setTimeout(sync, wait + 16);
        return;
      }
      if (mq.matches) return; // phones use the plain list, no stepper to track
      const line = window.innerHeight * DESKTOP_LINE;
      let index = 0;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) index = i;
      });
      setActive(index); // no re-render when unchanged
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    syncRef.current = schedule;

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mq.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(unlockTimer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", schedule);
    };
  }, []);

  // Click / keyboard: select the step and scroll it onto the reading line.
  const goTo = useCallback((index: number, focus = false) => {
    const el = stepRefs.current[index];
    if (!el) return;
    setActive(index);
    // Hold this step while the smooth scroll runs; any user scroll after that takes over again.
    lockUntil.current = performance.now() + 700;
    const release = () => {
      lockUntil.current = 0;
      syncRef.current();
    };
    window.addEventListener("wheel", release, { once: true, passive: true });
    window.addEventListener("touchstart", release, { once: true, passive: true });
    if (focus) el.focus({ preventScroll: true });
    const line = window.matchMedia(mobileQuery).matches ? MOBILE_LINE : DESKTOP_LINE;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top + rect.height / 2 - window.innerHeight * line;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = steps.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? Math.min(index + 1, last)
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? Math.max(index - 1, 0)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    goTo(next, true);
  };

  return (
    <section id="how" className="how">
      <div className="wrap sec hiw">
        <div className="hiw-left">
          <p className="eyebrow rv">{t.eyebrow}</p>
          <h2 className="h2 rv split">
            <SplitTitle text={t.title.text} hl={t.title.hl} />
          </h2>

          <div className="hsteps" ref={listRef} role="tablist" aria-label={t.stepsAria} aria-orientation="vertical">
            {steps.map((step, i) => (
              <button
                key={i}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`how-tab-${i + 1}`}
                aria-selected={i === active}
                aria-controls="how-panel"
                tabIndex={i === active ? 0 : -1}
                className={i === active ? "hstep on" : "hstep"}
                onClick={() => goTo(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="hnum">{i + 1}</span>
                <span className="htxt">
                  <span className="ht">{step.title}</span>
                  <span className="hd">{step.body}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Phone layout: simple vertical list, text then screen (hidden on desktop) */}
          <ol className="hiw-mobile" role="list">
            {steps.map((step, i) => (
              <li key={i} className="mstep rv">
                <div className={`mshot rv${i === 2 ? " mshot--light" : ""}${step.fit ? " mshot--fit" : ""}`}>
                  <Image src={step.screen} alt={step.screenAlt} fill sizes="240px" />
                </div>
                <p className="eyebrow">{t.stepLabel.replace("{n}", String(i + 1))}</p>
                <h3 className="h3">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div
          className="hiw-art"
          id="how-panel"
          role="tabpanel"
          aria-labelledby={`how-tab-${active + 1}`}
          aria-live="polite"
        >
          <svg className="hline rv" width="320" height="170" viewBox="0 0 320 170" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="hiwGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#84D2E5" />
                <stop offset="1" stopColor="#FF9FAA" />
              </linearGradient>
            </defs>
            <path d="M2 170 V44 Q2 2 44 2 H320" stroke="url(#hiwGrad)" strokeWidth="2" pathLength={1} />
          </svg>

          <div className="hcard">
            {steps.map((step, i) => (
              <Image
                key={i}
                src={step.photo}
                alt={i === active ? step.photoAlt : ""}
                aria-hidden={i !== active}
                className={i === active ? "on" : undefined}
                fill
                sizes="(max-width: 900px) 190px, 360px"
              />
            ))}
          </div>

          <div className="hphone">
            {steps.map((step, i) => (
              <Image
                key={i}
                src={step.screen}
                alt={i === active ? step.screenAlt : ""}
                aria-hidden={i !== active}
                className={[step.fit ? "is-fit" : "", i === active ? "on" : ""].join(" ").trim() || undefined}
                fill
                sizes="(max-width: 900px) 124px, 296px"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
