"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1400;

export function StatCounter({
  value,
  suffix = "",
  label,
  dark = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Starts finished, so the server HTML holds the real number and not 0.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const start = performance.now();
      const tick = (now: number) => {
        const next = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
        setProgress(next);
        if (next < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const count = Math.round((1 - Math.pow(1 - progress, 3)) * value);

  return (
    <div ref={ref}>
      <div className={`text-4xl md:text-5xl font-semibold tracking-tight tabular-nums ${dark ? "bg-gradient-to-br from-warning to-primary bg-clip-text text-transparent" : "text-dark"}`}>
        {count}
        {suffix}
      </div>
      <div className={`mt-2 text-sm ${dark ? "text-gray-400 font-medium uppercase tracking-wider" : "text-text-secondary"}`}>{label}</div>
    </div>
  );
}
