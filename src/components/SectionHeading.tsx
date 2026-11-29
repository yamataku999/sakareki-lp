import ScrollReveal from "./ScrollReveal";

type Props = {
  label: string;
  heading: React.ReactNode;
  sub?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  headingId?: string;
};

export default function SectionHeading({
  label,
  heading,
  sub,
  align = "left",
  tone = "light",
  headingId,
}: Props) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  const subColor = tone === "dark" ? "text-white/70" : "text-muted";

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      <ScrollReveal className="flex items-center gap-3">
        <span className="h-4 w-1 rounded-full bg-sky" aria-hidden="true" />
        <span className="font-display text-sm font-bold tracking-[0.2em] text-sky">
          {label}
        </span>
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <h2
          id={headingId}
          className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          {heading}
        </h2>
      </ScrollReveal>
      {sub ? (
        <ScrollReveal delay={140}>
          <p className={`max-w-xl text-base leading-relaxed sm:text-lg ${subColor}`}>{sub}</p>
        </ScrollReveal>
      ) : null}
    </div>
  );
}
