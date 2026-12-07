import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import type { Venture } from '@/lib/types';

interface VenturesProps {
  ventures: Venture[];
}

const statusMap: Record<Venture['status'], { label: string; dot: string }> = {
  live: { label: 'Live', dot: 'bg-emerald-600' },
  'in-development': { label: 'In Development', dot: 'bg-amber-600' },
  concept: { label: 'Concept', dot: 'bg-muted-foreground' },
};

function VentureArtifactPreview({
  variant,
}: {
  variant: Venture['previewVariant'];
}) {
  if (variant === 'kitforge') {
    return (
      <div className="flex h-full min-h-[210px] flex-col justify-between bg-ink p-5 text-ink-foreground grain-surface">
        <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted">
          <span>KITFORGE.MV</span>
          <span>PRINT SPEC · CMYK</span>
        </div>
        <div className="my-4 grid grid-cols-3 gap-2">
          {[
            { name: 'HOME', bg: '#181C1D', stripe: '#2E727A' },
            { name: 'AWAY', bg: '#EAE5DA', stripe: '#183F44' },
            { name: 'GK', bg: '#214246', stripe: '#D6C5A7' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between border border-white/10 p-3"
              style={{ backgroundColor: item.bg }}
            >
              <span
                className="h-1 w-full"
                style={{ backgroundColor: item.stripe }}
              />
              <span
                className="mt-8 font-mono-meta text-[9px] tracking-[0.16em]"
                style={{
                  color: item.bg === '#EAE5DA' ? '#151818' : '#F4F2EC',
                }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-ink-border pt-3 font-mono-meta text-[10px] text-ink-muted">
          <span>SQUAD ROSTER · 22 PLAYERS</span>
          <span>VECTOR READY</span>
        </div>
      </div>
    );
  }

  if (variant === 'paperwork') {
    return (
      <div className="flex h-full min-h-[210px] flex-col justify-between border border-border bg-card p-5">
        <div className="flex items-center justify-between border-b border-border pb-3 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>PAPERWORK.MV</span>
          <span className="text-primary">Q2 CALENDAR</span>
        </div>
        <div className="my-4 space-y-2.5">
          {[
            { item: 'MIRA GST Return · Q2', due: '28 JUL', done: true },
            { item: 'Business Name Renewal', due: '12 AUG', done: true },
            { item: 'Xpat Quota Verification', due: '04 SEP', done: false },
          ].map((row) => (
            <div
              key={row.item}
              className="flex items-center justify-between border border-border/80 bg-background/60 px-3 py-2 text-xs"
            >
              <span className="font-medium text-foreground">{row.item}</span>
              <span className="font-mono-meta text-[10px] text-muted-foreground">
                {row.due}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>COMPLIANCE WORKSPACE</span>
          <span>MALDIVES</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[210px] flex-col justify-between border border-border bg-surface p-5">
      <div className="flex items-center justify-between border-b border-border pb-3 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        <span>ATOLL STUDIO CMS</span>
        <span>PRISMA · POSTGRES</span>
      </div>
      <div className="my-4 space-y-2 font-mono-meta text-[11px] leading-relaxed text-foreground/85">
        <p className="text-muted-foreground">{'// schema.prisma'}</p>
        <p>
          <span className="text-primary">model</span> Project &#123; slug,
          category, presentation &#125;
        </p>
        <p>
          <span className="text-primary">model</span> Service &#123; index,
          offerings[], cadence &#125;
        </p>
        <p>
          <span className="text-primary">model</span> Venture &#123; status,
          problem, solution &#125;
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>CONTENT ENGINE</span>
        <span>API READY</span>
      </div>
    </div>
  );
}

export function Ventures({ ventures }: VenturesProps) {
  return (
    <section id="ventures" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              index="03"
              eyebrow="Digital Products & Ventures"
              title="Turning recurring problems into lasting tools."
            />
          </div>
          <Reveal className="lg:col-span-5 lg:pb-2" delay={100}>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Alongside client commissions, I build focused digital products and
              internal platforms born directly out of real operational friction
              in the Maldives.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Product Feature Rows */}
        <div className="mt-14 divide-y divide-border border-y border-border lg:mt-20">
          {ventures.map((venture, idx) => {
            const status = statusMap[venture.status];
            return (
              <Reveal key={venture.id} delay={idx * 80}>
                <article className="group grid gap-8 py-10 md:py-14 lg:grid-cols-12 lg:items-center lg:gap-12">
                  {/* Left 5 cols: Bespoke miniature product artifact */}
                  <div className="lg:col-span-5">
                    <VentureArtifactPreview variant={venture.previewVariant} />
                  </div>

                  {/* Right 7 cols: Problem -> Product editorial spotlight */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        <span>{venture.index}</span>
                        <span aria-hidden>·</span>
                        <span>{venture.kind}</span>
                      </div>

                      <span className="inline-flex items-center gap-2 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-foreground/80">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                          aria-hidden
                        />
                        {status.label}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl tracking-[-0.02em] text-foreground sm:text-4xl md:text-[2.75rem]">
                      {venture.name}
                    </h3>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          The Friction
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {venture.problem}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-foreground">
                          The Product
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                          {venture.solution}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {venture.highlights.map((item) => (
                          <span
                            key={item}
                            className="border border-border px-2.5 py-1 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <a
                        href="/#contact"
                        className="editorial-link inline-flex items-center gap-1.5 font-mono-meta text-[11px] uppercase tracking-[0.18em] text-foreground"
                      >
                        Inquire / Early Access
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
