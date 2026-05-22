type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={`animate-reveal ${
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }`}
    >
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-clay">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-ink/70 sm:text-lg">{description}</p>
    </div>
  );
}
