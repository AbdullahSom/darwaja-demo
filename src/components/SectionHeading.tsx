import { OrnamentDivider } from "./OrnamentDivider";

interface Props {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeading({ title, subtitle, light = false }: Props) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2
        className={`font-display text-3xl font-semibold sm:text-4xl ${light ? "text-cream-50" : "text-maroon-700"}`}
      >
        {title}
      </h2>
      <OrnamentDivider className="mt-3" />
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${light ? "text-cream-200" : "text-walnut-700"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
