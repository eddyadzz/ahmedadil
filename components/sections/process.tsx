import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import type { ProcessStage } from '@/lib/types';

interface ProcessProps {
  stages: ProcessStage[];
}

export function Process({ stages }: ProcessProps) {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-y border-border bg-surface py-24 md:py-32"
    >
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left narrative column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="05"
                eyebrow="Working Approach"
                title="Discover. Design. Build. Deliver."
                description="Four disciplined stages — whether handling a regulatory filing, designing a tournament kit, or shipping a web platform."
              />
            </div>
          </div>

          {/* Right scrolling architectural sequence */}
          <ol className="divide-y divide-border border-y border-border lg:col-span-7 lg:col-start-6">
            {stages.map((stage, idx) => (
              <li key={stage.id}>
                <Reveal delay={idx * 70}>
                  <div className="grid gap-4 py-9 sm:grid-cols-12 sm:items-baseline md:py-12">
                    <span className="font-display text-5xl leading-none tracking-[-0.03em] text-foreground/25 sm:col-span-3 md:text-6xl">
                      {stage.index}
                    </span>

                    <div className="sm:col-span-9">
                      <h3 className="font-display text-3xl tracking-[-0.02em] text-foreground md:text-4xl">
                        {stage.title}
                      </h3>
                      <p className="mt-3 text-sm leading-[1.75] text-muted-foreground md:text-[15px]">
                        {stage.description}
                      </p>
                      <p className="mt-5 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-foreground/75">
                        <span className="text-muted-foreground">Output — </span>
                        {stage.output}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
