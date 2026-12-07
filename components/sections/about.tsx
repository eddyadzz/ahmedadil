import Image from 'next/image';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import type { SiteProfile } from '@/lib/types';

interface AboutProps {
  site: SiteProfile;
}

export function About({ site }: AboutProps) {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border py-24 md:py-32"
    >
      <div className="container-editorial">
        <SectionHeading
          index="04"
          eyebrow="About"
          title="Practical work, done with editorial discipline."
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Editorial Portrait Frame */}
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden border border-border bg-surface">
                <Image
                  src={site.portraitImage}
                  alt={`Portrait of ${site.name} in studio`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale-[22%] contrast-[1.03] transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>{site.name} · Founder</span>
                <span>{site.coordinates}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right 6 cols (offset 1): Pull-lead, calm narrative, and 2x2 hairline ledger */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={80}>
              <p className="font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.18] tracking-[-0.02em] text-foreground">
                {site.aboutLead}
              </p>
            </Reveal>

            <div className="mt-8 space-y-5 text-base leading-[1.8] text-muted-foreground">
              {site.aboutParagraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={140 + idx * 70}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={260}>
              <dl className="mt-12 grid grid-cols-1 border-t border-border sm:grid-cols-2">
                {site.aboutFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-border py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
                  >
                    <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
