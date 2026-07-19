import { ReactNode } from "react";

export function Container({
  children,
  wide = false,
  className = "",
}: {
  children: ReactNode;
  wide?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full px-6 md:px-10 ${
        wide ? "max-w-[1440px]" : "max-w-[1200px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
