"use client";

import { useEffect, useRef } from "react";

export function MouseGlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const glow = glowRef.current;
    if (!container || !glow) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef} 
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
