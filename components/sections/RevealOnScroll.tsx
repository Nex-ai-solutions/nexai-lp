"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

/**
 * Fades its children in as they scroll into view.
 * The server HTML is visible: only content that is still below the fold after
 * hydration is hidden, so nothing depends on JavaScript to appear.
 * The styles for data-reveal are in globals.css.
 */
export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.reveal = "visible";
        observer.disconnect();
      },
      // The huge top margin also reveals content that a fast scroll or an anchor jump skipped past.
      { rootMargin: "1000000px 0px -50px 0px" }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties} className={`relative isolate ${className}`}>
      {children}
    </div>
  );
}
