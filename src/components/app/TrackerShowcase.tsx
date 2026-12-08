"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type SVGProps } from "react";
import { ChartIcon, ClockIcon, PillIcon, SparkleIcon } from "@/components/icons";
import screenGrowth from "@/assets/app/tracker-growth.webp";
import screenMilestones from "@/assets/app/tracker-milestones.webp";
import screenTummy from "@/assets/app/tracker-tummy.webp";
import screenMedication from "@/assets/app/tracker-medication.webp";

export type TrackerKey = "growth" | "milestones" | "tummy" | "medication";
type Copy = { name: string; caption: string; screenAlt: string };

// Real app screen, icon and tint per tracker, in copy-doc order.
const media: { key: TrackerKey; screen: StaticImageData; icon: ComponentType<SVGProps<SVGSVGElement>>; tone: "blue" | "pink" }[] = [
  { key: "growth", screen: screenGrowth, icon: ChartIcon, tone: "blue" },
  { key: "milestones", screen: screenMilestones, icon: SparkleIcon, tone: "pink" },
  { key: "tummy", screen: screenTummy, icon: ClockIcon, tone: "blue" },
  { key: "medication", screen: screenMedication, icon: PillIcon, tone: "pink" },
];

/** Scroll distance per tracker in pinned mode, as a share of the window height. */
const STEP = 0.55;

type Pin = { on: boolean; top: number; distance: number; height: number };

/**
 * The four trackers: tabs on one side, the real app screen in a phone on the other,
 * with the neighbouring screens fanned out behind it.
 *
 * Pinned mode (whenever the showcase fits in the window): it sticks while the page
 * scrolls past it and scrolling moves through the trackers; the bar under the active tab
 * fills with the scroll. Clicking a tab scrolls to that tracker.
 *
 * Auto-play mode (windows too short to pin it): the bar fills on a timer and opens the
 * next tab; it pauses while hovered, focused or off screen. No auto-play with reduced motion.
 */
export default function TrackerShowcase({ t, label }: { t: Record<TrackerKey, Copy>; label: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pin, setPin] = useState<Pin>({ on: false, top: 0, distance: 0, height: 0 });
  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lockUntil = useRef(0);
  const n = media.length;

  // Auto-play only while the showcase is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pinned mode: measure (on load / resize) whether the showcase fits under the header.
  useEffect(() => {
    const measure = () => {
      const root = rootRef.current;
      if (!root) return;
      const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      // Phones: the sticky App Store bar covers the bottom of the window.
      const bar = document.querySelector<HTMLElement>(".sticky-cta")?.offsetHeight ?? 0;
      const room = window.innerHeight - header - bar;
      // The caption under the phone (phones only) is hidden while pinned, so leave it out.
      const caption = root.querySelector<HTMLElement>(".tk-show__caption")?.offsetHeight ?? 0;
      // Phones/tablets: size the phone stage to the room left, so the showcase can pin
      // on short screens too (the phones inside scale with --tk-stage-h).
      const stage = root.querySelector<HTMLElement>(".tk-stage");
      if (stage && window.matchMedia("(max-width: 900px)").matches) {
        const other = root.offsetHeight - caption - stage.offsetHeight;
        const want = Math.round(Math.min(450, Math.max(260, room - other - 20)));
        if (Math.abs(stage.offsetHeight - want) > 1) root.style.setProperty("--tk-stage-h", `${want}px`);
      } else {
        root.style.removeProperty("--tk-stage-h");
      }
      const h = root.offsetHeight - caption;
      const on = h <= room - 16;
      const next: Pin = on
        ? { on, top: Math.round(header + Math.max(8, (room - h) / 2)), distance: Math.round(n * window.innerHeight * STEP), height: h }
        : { on: false, top: 0, distance: 0, height: 0 };
      // Keep the same object when nothing changed (no re-render, no scroll listener reset).
      setPin((cur) =>
        cur.on === next.on && cur.top === next.top && cur.distance === next.distance && cur.height === next.height ? cur : next,
      );
    };
    measure();
    // Re-measure when the window or the showcase itself changes size (fonts loading, captions wrapping).
    const ro = new ResizeObserver(measure);
    if (rootRef.current) ro.observe(rootRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [n]);

  // Pinned mode: scroll position -> active tracker + progress of the bar (CSS var, no re-render).
  useEffect(() => {
    if (!pin.on) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      const track = trackRef.current;
      const root = rootRef.current;
      if (!track || !root) return;
      const p = Math.min(1, Math.max(0, (pin.top - track.getBoundingClientRect().top) / pin.distance));
      const index = Math.min(n - 1, Math.floor(p * n));
      root.style.setProperty("--tk-p", Math.min(1, p * n - index).toFixed(3));
      document.documentElement.toggleAttribute("data-tk-pinned", p > 0 && p < 1);
      if (performance.now() > lockUntil.current) setActive(index);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeAttribute("data-tk-pinned");
    };
  }, [pin, n]);

  const select = useCallback(
    (i: number, focus = false) => {
      const next = (i + n) % n;
      setActive(next);
      if (focus) tabRefs.current[next]?.focus({ preventScroll: true });
      const track = trackRef.current;
      if (!pin.on || !track) return;
      // Pinned: scroll to the middle of that tracker's stretch; hold it while the smooth scroll runs.
      lockUntil.current = performance.now() + 900;
      const y = window.scrollY + track.getBoundingClientRect().top - pin.top + ((next + 0.5) / n) * pin.distance;
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    },
    [n, pin],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 };
    if (e.key in keys) {
      e.preventDefault();
      // Pinned mode does not wrap around (it would jump the page back up).
      const k = keys[e.key];
      select(pin.on ? Math.min(n - 1, Math.max(0, k)) : k, true);
    }
  };

  const playing = inView && !paused;
  const prev = (active - 1 + n) % n;
  const next = (active + 1) % n;

  return (
    <div
      ref={trackRef}
      className={`tk-track${pin.on ? " is-pinned" : ""}`}
      style={pin.on ? { height: pin.height + pin.distance } : undefined}
    >
    <div
      ref={rootRef}
      className={`tk-show${playing ? "" : " is-paused"}`}
      style={pin.on ? ({ top: pin.top } as CSSProperties) : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="tk-tabs" role="tablist" aria-label={label} aria-orientation="vertical">
        {media.map((m, i) => {
          const Icon = m.icon;
          const on = i === active;
          return (
            <button
              key={m.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tk-tab-${m.key}`}
              aria-selected={on}
              aria-controls="tk-panel"
              tabIndex={on ? 0 : -1}
              className={`tk-tab tk-tab--${m.tone}${on ? " on" : ""}`}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className={`tk-icon tk-icon--${m.tone}`}>
                <Icon width={20} height={20} />
              </span>
              <span className="tk-tab__text">
                <span className="tk-tab__name">{t[m.key].name}</span>
                <span className="tk-tab__caption">{t[m.key].caption}</span>
              </span>
              {/* Progress bar: follows the scroll when pinned; otherwise a timer that opens the next tab */}
              {on && (
                <span className="tk-tab__timer" aria-hidden="true">
                  <span key={active} onAnimationEnd={() => !pin.on && select(active + 1)} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Small phones: the tabs are icons only, so the active tracker's name shows here */}
      <p className="tk-show__title" aria-hidden="true">
        {t[media[active].key].name}
      </p>

      <div className="tk-stage" id="tk-panel" role="tabpanel" aria-labelledby={`tk-tab-${media[active].key}`}>
        <div className="blob tk-stage__blob tk-stage__blob--pink" aria-hidden="true" />
        <div className="blob tk-stage__blob tk-stage__blob--blue" aria-hidden="true" />

        {/* Neighbouring screens, fanned out behind (decorative) */}
        {[prev, next].map((i, side) => (
          <div key={side} className={`tk-phone tk-phone--back tk-phone--${side ? "right" : "left"}`} aria-hidden="true">
            {media.map((m, j) => (
              <Image key={m.key} src={m.screen} alt="" className={j === i ? "on" : undefined} sizes="200px" />
            ))}
          </div>
        ))}

        <div className="tk-phone tk-phone--main">
          {media.map((m, i) => (
            <Image
              key={m.key}
              src={m.screen}
              alt={i === active ? t[m.key].screenAlt : ""}
              aria-hidden={i !== active}
              className={i === active ? "on" : undefined}
              sizes="(max-width: 900px) 230px, 290px"
            />
          ))}
        </div>
      </div>

      {/* Phones: the active tracker's caption under the phone (the tabs only show names there) */}
      <p className="tk-show__caption" aria-hidden="true">
        {t[media[active].key].caption}
      </p>
    </div>
    </div>
  );
}
