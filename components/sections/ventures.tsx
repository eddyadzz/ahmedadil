import Image from 'next/image';
import { ArrowUpRight, Check } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { ventures } from '@/lib/content';

const statusLabels: Record<string, string> = {
  live: 'Live',
  'in-development': 'In development',
  concept: 'Concept',
};

export function Ventures() {
  return (
    <section id="ventures" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="03"
          eyebrow="Digital products & ventures"
          title="Building, not just consulting."
          description="Ongoing products and platforms — some client-facing, some internal — that turn repeated problems into repeatable tools."
        />

        <div className="mt-14 space-y-px border border-border bg-border">
          {ventures.map((venture, i) => (
            <article
              key={venture.id}
              className="reveal group grid gap-6 bg-card p-6 transition-colors hover:bg-muted/60 md:grid-cols-12 md:items-center md:p-10"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="md:col-span-1">
                <span className="font-display text-lg text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-2xl tracking-tight md:text-3xl">
                  {venture.name}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {venture.kind}
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      venture.status === 'live' ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                    aria-hidden
                  />
                  {statusLabels[venture.status]}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-4">
                {venture.description}
              </p>

              <div className="flex flex-wrap gap-2 md:col-span-2 md:justify-end">
                {venture.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    <Check className="h-3 w-3" aria-hidden />
                    {h}
                  </span>
                ))}
              </div>

              <ArrowUpRight
                className="hidden h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:col-span-1 md:inline-flex md:justify-self-end"
                aria-hidden
              />
            </article>
          ))}
        </div>

        <div className="reveal mt-14 grid gap-6 md:grid-cols-2">
          <div className="relative aspect-[16/9] overflow-hidden image-zoom">
            <Image
              src="https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Workspace with design software on screen"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center border border-border bg-card p-8 md:p-12">
            <p className="font-display text-2xl leading-snug tracking-tight md:text-3xl">
              Every venture starts the same way — as a real problem, for a real
              business, solved properly.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Products that come out of client work carry that grounding: they
              solve something specific, then scale from there.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
