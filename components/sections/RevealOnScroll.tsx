"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { 
        threshold: 0,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ 
        transitionDelay: visible ? `${delay}ms` : "0ms",
        transitionDuration: "1000ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" // Smooth decelerating curve
      }}
      className={`transition-all ${
        visible ? "opacity-100 translate-y-0 blur-none" : "opacity-0 translate-y-8 blur-sm"
      } ${className}`}
    >
      {children}
    </div>
  );
}
