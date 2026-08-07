import Link from "next/link";

export function IndustryPillRow({
  industries,
  dark = true,
}: {
  industries: { slug: string; name: string }[];
  dark?: boolean;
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
            className={`relative flex items-center justify-center overflow-hidden rounded-full px-6 py-3.5 text-sm md:text-base font-medium transition-all duration-300 group ${
              dark
                ? "bg-white/5 border border-white/10 text-white/80 shadow-sm hover:shadow-[0_0_20px_rgba(255,0,68,0.3)] hover:border-[#ff0044]"
                : "bg-white border border-border text-dark shadow-card hover:shadow-card-hover hover:border-[#ff0044] hover:text-primary"
            }`}
          >
            <div
              className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 ${
                dark
                  ? "bg-gradient-to-r from-[#ff0044]/10 via-[#ff0044]/20 to-[#ff0044]/10"
                  : "bg-gradient-to-r from-[#ff0044]/5 via-[#ff0044]/10 to-[#ff0044]/5"
              }`}
            />
            <span
              className={`relative z-10 transition-colors duration-300 ${
                dark ? "group-hover:text-white" : "group-hover:text-primary"
              }`}
            >
              {industry.name}
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}
