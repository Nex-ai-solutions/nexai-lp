"use client";

import { useEffect, useRef } from "react";

// All glows on a page share one pointer listener and one animation frame.
// Only glows that are on screen are registered.
const visibleGlows = new Map<HTMLElement, HTMLElement>();
let pointer = { x: 0, y: 0 };
let frame = 0;

function moveGlows() {
  frame = 0;
  // Do every layout read before the first style write.
  const moves = Array.from(visibleGlows, ([container, glow]) => ({
    glow,
    rect: container.getBoundingClientRect(),
  }));
  for (const { glow, rect } of moves) {
    glow.style.transform = `translate(${pointer.x - rect.left}px, ${pointer.y - rect.top}px) translate(-50%, -50%)`;
  }
}

function handlePointerMove(e: MouseEvent) {
  pointer = { x: e.clientX, y: e.clientY };
  if (!frame) frame = requestAnimationFrame(moveGlows);
}

function showGlow(container: HTMLElement, glow: HTMLElement) {
  if (visibleGlows.size === 0) {
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
  }
  visibleGlows.set(container, glow);
}

function hideGlow(container: HTMLElement) {
  if (visibleGlows.delete(container) && visibleGlows.size === 0) {
    window.removeEventListener("mousemove", handlePointerMove);
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

export function MouseGlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const glow = glowRef.current;
    if (!container || !glow) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) showGlow(container, glow);
      else hideGlow(container);
    });

    observer.observe(container);
    return () => {
      observer.disconnect();
      hideGlow(container);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 rounded-[inherit] pointer-events-none"
    >
      <div
        ref={glowRef}
        className="absolute left-0 top-0 w-64 h-64 bg-primary/40 blur-[80px] rounded-full pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: "translate(50%, 50%) translate(-50%, -50%)" }}
      />
    </div>
  );
}
