"use client";

import { useEffect, useRef } from "react";

/**
 * A small burst of brand-coloured sparks wherever the visitor clicks or taps
 * (React Bits "ClickSpark"). One fixed, click-through canvas that only draws
 * while sparks are alive. Off for prefers-reduced-motion and keyboard "clicks".
 */
const COLORS = ["#ff9faa", "#84d2e5", "#00194f"];
const COUNT = 8;
const DURATION = 450; // ms
const RADIUS = 22; // px the sparks travel
const LENGTH = 9; // px of each spark line at the start

type Spark = { x: number; y: number; angle: number; start: number; color: string };

export default function ClickSpark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let sparks: Spark[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      sparks = sparks.filter((s) => {
        const p = Math.max(0, (now - s.start) / DURATION);
        if (p >= 1) return false;
        const eased = p * (2 - p); // ease-out
        const dist = eased * RADIUS + 4;
        const len = LENGTH * (1 - eased);
        const cos = Math.cos(s.angle);
        const sin = Math.sin(s.angle);
        ctx.strokeStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(s.x + dist * cos, s.y + dist * sin);
        ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);
        ctx.stroke();
        return true;
      });
      raf = sparks.length ? requestAnimationFrame(draw) : 0;
    };

    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) return; // keyboard-activated click: no pointer position
      const start = performance.now();
      for (let i = 0; i < COUNT; i++) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          angle: (2 * Math.PI * i) / COUNT,
          start,
          color: COLORS[i % COLORS.length],
        });
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={ref} className="click-spark" aria-hidden="true" />;
}
