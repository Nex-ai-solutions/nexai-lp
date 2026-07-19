import Link from "next/link";

export function IndustryPillRow({
  industries,
}: {
  industries: { slug: string; name: string }[];
}) {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6 py-8 px-4">
      {industries.map((industry, i) => (
        <div 
          key={industry.slug} 
          className="animate-float" 
          style={{ animationDelay: `${i * 150}ms` }}
        >
          <Link
            href={`/industries/${industry.slug}`}
            className="relative flex items-center justify-center overflow-hidden rounded-full bg-white border border-border/60 px-6 py-3.5 text-sm md:text-base font-medium text-dark shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_8px_30px_-4px_rgba(223,31,79,0.2)] hover:border-primary group"
          >
            <div className="absolute inset-0 translate-y-full bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative z-10 group-hover:text-primary transition-colors duration-300">
              {industry.name}
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}
