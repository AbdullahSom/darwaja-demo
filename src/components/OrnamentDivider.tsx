/** Thin rule with a diamond in the middle. */
export function OrnamentDivider({
  className = "",
  colorClass = "text-gold-500",
}: {
  className?: string;
  colorClass?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 bg-current opacity-60" />
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 1l11 11-11 11L1 12z" />
      </svg>
      <span className="h-px w-16 bg-current opacity-60" />
    </div>
  );
}
