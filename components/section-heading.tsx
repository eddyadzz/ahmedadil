export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  dark,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className="reveal max-w-2xl">
      <p
        className={`flex items-center gap-3 text-xs uppercase tracking-[0.25em] ${
          dark ? 'text-ink-foreground/60' : 'text-muted-foreground'
        }`}
      >
        <span aria-hidden>{index}</span>
        <span className={`h-px w-8 ${dark ? 'bg-ink-foreground/30' : 'bg-border'}`} aria-hidden />
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`mt-4 font-display text-4xl leading-[1.1] tracking-tight md:text-5xl lg:text-6xl ${
          dark ? 'text-ink-foreground' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed md:text-lg ${
            dark ? 'text-ink-foreground/65' : 'text-muted-foreground'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
