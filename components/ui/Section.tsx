import { ReactNode } from "react";
import { Container } from "./Container";

type Variant = "light" | "surface" | "dark";

const variantClasses: Record<Variant, string> = {
  light: "bg-bg text-dark tone-light z-0 bg-grid shadow-inner",
  surface: "bg-surface text-dark tone-light z-0 bg-grid shadow-inner",
  dark: "bg-[#0a0a0c] text-white tone-dark z-20 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.8),0_20px_60px_-15px_rgba(0,0,0,0.8)]",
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
      className={`py-16 md:py-24 relative overflow-hidden ${variantClasses[variant]} ${className}`}
    >
      <Container wide={wide}>{children}</Container>
    </section>
  );
}
