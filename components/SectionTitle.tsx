type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
};

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center"
}: SectionTitleProps) {
  const alignment =
    align === "left" ? "items-start text-left" : align === "right" ? "items-end text-right" : "items-center text-center";

  return (
    <div className={`flex flex-col gap-2 ${alignment}`}>
      {eyebrow ? (
        <span className="uppercase tracking-[0.25em] text-xs text-primary font-semibold">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-dark leading-tight">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base md:text-lg text-dark/70 max-w-2xl">{subtitle}</p>
      ) : null}
    </div>
  );
}
