import { Sprout } from "lucide-react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider ${
            light ? "bg-white/10 text-gold-300" : "bg-forest-50 text-forest-700"
          }`}
        >
          <Sprout className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-forest-950"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            light ? "text-forest-100/85" : "text-forest-800/75"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
