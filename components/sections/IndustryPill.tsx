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
            className="relative flex items-center justify-center overflow-hidden rounded-full bg-white/5 border border-white/10 px-6 py-3.5 text-sm md:text-base font-medium text-white/80 shadow-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,68,0.3)] hover:border-[#ff0044] group"
          >
            <div className="absolute inset-0 translate-y-full bg-gradient-to-r from-[#ff0044]/10 via-[#ff0044]/20 to-[#ff0044]/10 transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              {industry.name}
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}
