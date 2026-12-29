export function Badge({
  children,
  tone = "surface",
}: {
  children: React.ReactNode;
  tone?: "surface" | "primary";
}) {
  const toneClasses =
    tone === "primary"
      ? "bg-primary/10 text-primary-text"
      : "bg-surface-alt text-text-secondary";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${toneClasses}`}
    >
      {children}
    </span>
  );
}
