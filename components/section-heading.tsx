import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <Reveal>
        <p
          className={cn(
            'font-mono-meta flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]',
            dark ? 'text-ink-muted' : 'text-muted-foreground'
          )}
        >
          <span aria-hidden>{index}</span>
          <span
            className={cn(
              'h-px w-8',
              dark ? 'bg-ink-border' : 'bg-border'
            )}
            aria-hidden
          />
          <span>{eyebrow}</span>
        </p>
      </Reveal>

      <Reveal variant="mask" delay={60} className="mt-4">
        <h2
          className={cn(
            'font-display text-[clamp(2.35rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em]',
            dark ? 'text-ink-foreground' : 'text-foreground'
          )}
        >
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={120}>
          <p
            className={cn(
              'mt-5 max-w-xl text-base leading-relaxed md:text-[17px]',
              dark ? 'text-ink-muted' : 'text-muted-foreground'
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
