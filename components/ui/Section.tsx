import { ReactNode } from "react";
import { Container } from "./Container";

type Variant = "light" | "surface" | "dark";

const variantClasses: Record<Variant, string> = {
  light: "bg-bg text-dark z-0 bg-grid shadow-inner",
  surface: "bg-surface text-dark z-0 bg-grid shadow-inner",
  dark: "bg-[#0a0a0c] text-white z-20 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.8),0_20px_60px_-15px_rgba(0,0,0,0.8)]",
};

export function Section({
  children,
  variant = "light",
  wide = false,
  className = "",
  id,
}: {
  children: ReactNode;
  variant?: Variant;
  wide?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 relative overflow-hidden group ${variantClasses[variant]} ${className}`}
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity duration-1000 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent animate-pulse" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none group-hover:opacity-[0.04] transition-opacity duration-1000 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary-dark/30 via-transparent to-transparent" />
      <Container wide={wide}>{children}</Container>
    </section>
  );
}
