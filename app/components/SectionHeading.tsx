type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`mb-12 max-w-2xl ${alignCls}`}>
      <span
        data-aos="fade-up"
        className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        {eyebrow}
      </span>
      <h2
        data-aos="fade-up"
        data-aos-delay="100"
        className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-4 text-sm leading-relaxed text-silver sm:text-base"
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
