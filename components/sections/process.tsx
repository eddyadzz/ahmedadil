import { SectionHeading } from '@/components/section-heading';
import { approach } from '@/lib/content';

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-secondary/60 py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="05"
          eyebrow="Working approach"
          title="Discover. Design. Build. Deliver."
          description="A simple process, followed honestly. It keeps projects moving and surprises to a minimum."
        />

        <ol className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {approach.map((step, i) => (
            <li
              key={step.id}
              className="reveal group relative bg-card p-8 transition-colors hover:bg-card md:p-10"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="font-display text-5xl text-border transition-colors duration-500 group-hover:text-primary md:text-6xl">
                {step.index}
              </span>
              <h3 className="mt-6 font-display text-2xl tracking-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              <span
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
