import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "onDarkGhost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-btn font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark hover:shadow-card-hover hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-dark border border-border hover:border-dark",
  ghost: "bg-transparent text-dark underline-offset-4 hover:underline px-0",
  onDark: "bg-white text-dark hover:bg-white/90",
  onDarkGhost: "bg-transparent text-white underline-offset-4 hover:underline px-0",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-[15px]",
  lg: "h-12 px-7 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const isGhost = variant === "ghost" || variant === "onDarkGhost";
  const classes = `${base} ${variants[variant]} ${isGhost ? "" : sizes[size]} ${className}`;

  // A link cannot be disabled, so a disabled Button always renders as a button.
  if (href && !disabled) {
    if (/^(https?:|mailto:|tel:)/i.test(href)) {
      const newTab = /^https?:/i.test(href)
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};
      return (
        <a href={href} onClick={onClick} className={classes} {...newTab}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
