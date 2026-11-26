import { OrnamentDivider } from "./OrnamentDivider";

interface Props {
  title: string;
  subtitle?: string;
  variant?: "default" | "peacock";
}

const styles = {
  default: {
    title: "text-maroon-700",
    subtitle: "text-walnut-700",
    ornament: "text-gold-500",
  },
  peacock: {
    title: "text-white",
    subtitle: "text-mint-200",
    ornament: "text-coral-400",
  },
};

export function SectionHeading({ title, subtitle, variant = "default" }: Props) {
  const s = styles[variant];
  return (
    <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">
      <h2 className={`font-display text-3xl font-semibold sm:text-4xl ${s.title}`}>
        {title}
      </h2>
      <OrnamentDivider className="mt-3" colorClass={s.ornament} />
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${s.subtitle}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
