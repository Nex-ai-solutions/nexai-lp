import Link from "next/link";

export function Breadcrumb({
  items,
  dark = false,
}: {
  items: { label: string; href?: string }[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-sm font-medium ${
          dark ? "text-white" : "text-text-secondary"
        }`}
      >
        {items.map((item, i) => (
          <li key={`${i}-${item.label}`} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className={dark ? "text-white/60 font-normal" : ""}>/</span>}
            {item.href ? (
              <Link
                href={item.href}
                className={dark ? "text-white/90 hover:text-white transition-colors" : "hover:text-dark transition-colors"}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={i === items.length - 1 ? "page" : undefined}
                className={dark ? "text-white font-semibold" : "text-dark"}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
