export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span
        className={`inline-block text-xs font-bold uppercase tracking-[0.2em] ${
          dark
            ? "text-yolk"
            : "rounded-full bg-yolk-tint px-3.5 py-1 text-forest"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] ${
          dark ? "text-cream" : "text-forest"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            dark ? "text-cream/85" : "text-forest/85"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
