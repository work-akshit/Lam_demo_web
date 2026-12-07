"use client";

import { useEffect } from "react";

/**
 * Mouse-driven effects for the homepage, wired up once with event delegation so the
 * sections themselves stay Server Components. Each effect only writes CSS variables;
 * home.css decides what they move.
 *
 * - `[data-tilt]` / `[data-spot]`: --mx/--my (px) and --px/--py (0–1) of the pointer
 *   over the element, plus `data-active` while hovered (React Bits "TiltedCard" / "SpotlightCard").
 * - `[data-magnet]`: --gx/--gy pull toward the pointer when it comes near (React Bits "Magnet").
 * - `[data-parallax]`: --hx/--hy = pointer offset from the viewport centre (-0.5–0.5),
 *   for layered depth in the hero art.
 *
 * Only runs with a real hover-capable pointer and without prefers-reduced-motion.
 */
const MAGNET_REACH = 48; // px around the element where the pull starts
const MAGNET_STRENGTH = 0.28;

export default function PointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnet]"));
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let hovered: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let raf = 0;

    const release = (el: HTMLElement) => {
      el.removeAttribute("data-active");
      el.style.setProperty("--px", "0.5");
      el.style.setProperty("--py", "0.5");
    };

    const frame = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const { clientX: x, clientY: y } = e;

      // Tilt + spotlight: the element under the pointer.
      const target =
        e.target instanceof Element ? e.target.closest<HTMLElement>("[data-tilt], [data-spot]") : null;
      if (hovered && hovered !== target) release(hovered);
      hovered = target;
      if (target) {
        const r = target.getBoundingClientRect();
        target.setAttribute("data-active", "");
        target.style.setProperty("--mx", `${(x - r.left).toFixed(1)}px`);
        target.style.setProperty("--my", `${(y - r.top).toFixed(1)}px`);
        target.style.setProperty("--px", ((x - r.left) / r.width).toFixed(3));
        target.style.setProperty("--py", ((y - r.top) / r.height).toFixed(3));
      }

      // Magnets: pull while the pointer is within reach of the element.
      for (const m of magnets) {
        const r = m.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 2);
        const near = Math.abs(dx) < r.width / 2 + MAGNET_REACH && Math.abs(dy) < r.height / 2 + MAGNET_REACH;
        m.style.setProperty("--gx", near ? `${(dx * MAGNET_STRENGTH).toFixed(1)}px` : "0px");
        m.style.setProperty("--gy", near ? `${(dy * MAGNET_STRENGTH).toFixed(1)}px` : "0px");
      }

      // Parallax: only while the layer is on screen.
      for (const layer of layers) {
        const r = layer.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        layer.style.setProperty("--hx", (x / window.innerWidth - 0.5).toFixed(3));
        layer.style.setProperty("--hy", (y / window.innerHeight - 0.5).toFixed(3));
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // Pointer left the window: let everything settle back.
    const onLeave = () => {
      if (hovered) release(hovered);
      hovered = null;
      for (const m of magnets) {
        m.style.setProperty("--gx", "0px");
        m.style.setProperty("--gy", "0px");
      }
      for (const layer of layers) {
        layer.style.setProperty("--hx", "0");
        layer.style.setProperty("--hy", "0");
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);

  return null;
}
