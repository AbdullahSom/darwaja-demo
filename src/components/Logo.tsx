import { siteConfig } from "@/config/site";

/** Invented logo mark: a pointed Mughal arch (jharoka) with an inner arch. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 44V24Q8 12 24 4Q40 12 40 24V44Z" />
      <path d="M16 44V26Q16 18 24 13Q32 18 32 26V44" />
      <path d="M24 30v6M21 33h6" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 ${light ? "text-gold-300" : "text-maroon-700"}`}
    >
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="leading-tight">
        <span className="block font-display text-xl font-semibold tracking-wide">
          {siteConfig.shortName}
        </span>
        <span
          className={`block text-[0.65rem] uppercase tracking-[0.3em] ${light ? "text-cream-200" : "text-gold-600"}`}
        >
          Furniture · Sialkot
        </span>
      </span>
    </span>
  );
}
