import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import type { ServicePillar, SiteProfile } from '@/lib/types';

interface HeroProps {
  site: SiteProfile;
  services: ServicePillar[];
}

export function Hero({ site, services }: HeroProps) {
  return (
    <section className="relative overflow-hidden pb-14 pt-24 md:pb-20 md:pt-28 lg:pt-32">
      <div className="container-editorial">
        {/* Top metadata bar */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 font-mono-meta text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              {site.tagline}
            </span>
            <span className="hidden sm:inline">
              {site.location} · {site.coordinates}
            </span>
          </div>
        </Reveal>

        {/* Monumental full-width 12-column editorial headline */}
        <div className="mt-8 md:mt-10">
          <h1 className="font-display text-[clamp(3rem,7.4vw,6.75rem)] leading-[0.98] tracking-[-0.03em] text-foreground">
            <Reveal variant="mask">
              <span>{site.headlineLead}</span>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <span>
                <em className="italic">{site.headlineItalic}</em>{' '}
                {site.headlineEnd}
              </span>
            </Reveal>
          </h1>
        </div>

        {/* Asymmetric editorial sub-row: positioning left, studio craft diptych right */}
        <div className="mt-10 grid gap-10 border-t border-border pt-8 lg:mt-12 lg:grid-cols-12 lg:gap-12 lg:pt-10">
          <Reveal className="flex flex-col justify-between lg:col-span-5" delay={140}>
            <div>
              <p className="max-w-md text-base leading-[1.7] text-foreground/80 md:text-[17px]">
                {site.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/#contact"
                  className="group inline-flex h-11 items-center gap-2.5 rounded-[2px] bg-ink px-6 text-[13px] font-medium tracking-[0.02em] text-ink-foreground transition-colors hover:bg-primary"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/#work"
                  className="editorial-link pb-1 text-[13px] font-medium tracking-[0.02em] text-foreground"
                >
                  Explore selected work
                </Link>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.18em] text-muted-foreground lg:mt-14">
              <span className="h-px w-6 bg-border" aria-hidden />
              <span>{site.availability}</span>
            </div>
          </Reveal>

          {/* Curated Studio Craft Diptych — real discipline specimens, no generic beach stock */}
          <Reveal className="lg:col-span-7" delay={200}>
            <div className="grid gap-4 sm:grid-cols-12">
              {/* Plate A: Dark studio textile / jersey craft study */}
              <Link
                href="/#work"
                className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-ink p-6 text-ink-foreground grain-surface sm:col-span-7 sm:min-h-[300px]"
              >
                <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  <span>SPECIMEN 01 · CREATIVE</span>
                  <span>CUSTOM KIT</span>
                </div>

                {/* Architectural minimalist kit detail lines */}
                <div className="my-4 flex flex-1 items-center justify-center">
                  <svg
                    viewBox="0 0 260 150"
                    className="w-full max-w-[240px] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    aria-hidden
                  >
                    <g fill="none" stroke="#367C84" strokeOpacity="0.55">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <path
                          key={i}
                          d={`M 10 ${24 + i * 20} Q 85 ${8 + i * 18} 145 ${30 + i * 20} T 250 ${22 + i * 20}`}
                          strokeWidth={i % 2 === 0 ? '1.3' : '0.7'}
                        />
                      ))}
                    </g>
                    <rect
                      x="92"
                      y="36"
                      width="76"
                      height="76"
                      fill="#0D1010"
                      fillOpacity="0.82"
                      stroke="#F4F2EC"
                      strokeOpacity="0.22"
                    />
                    <text
                      x="130"
                      y="86"
                      textAnchor="middle"
                      fill="#F4F2EC"
                      fontSize="38"
                      fontFamily="var(--font-display), Georgia, serif"
                      fontStyle="italic"
                    >
                      10
                    </text>
                  </svg>
                </div>

                <div className="flex items-end justify-between border-t border-ink-border pt-3.5">
                  <div>
                    <p className="font-display text-xl tracking-[-0.01em]">
                      Hulhumalé Futsal Series
                    </p>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      Identity · Apparel · Print
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-foreground" />
                </div>
              </Link>

              {/* Plate B: Architectural compliance & software precision plate */}
              <Link
                href="/#ventures"
                className="group relative flex min-h-[260px] flex-col justify-between border border-border bg-card p-6 sm:col-span-5 sm:min-h-[300px]"
              >
                <div className="flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>SPECIMEN 02</span>
                  <span>SYSTEMS</span>
                </div>

                <div className="my-5 space-y-3 border-y border-border py-5">
                  {[
                    { label: 'MIRA / GST Returns', tag: 'FILING' },
                    { label: 'Xpat Portal Ops', tag: 'COMPLIANCE' },
                    { label: 'Custom Web Apps', tag: 'NEXT.JS' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-foreground">
                        {item.label}
                      </span>
                      <span className="font-mono-meta text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-display text-xl leading-tight tracking-[-0.01em] text-foreground">
                      Paperwork & Software
                    </p>
                    <p className="mt-0.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Built for MV founders
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* 3-Pillar Hairline Index Bar — replaces generic 4-box stats and bouncing arrow */}
        <Reveal delay={240}>
          <div className="mt-14 grid border-y border-border md:mt-20 md:grid-cols-3 md:divide-x md:divide-border">
            {services.map((pillar) => (
              <Link
                key={pillar.id}
                href={`/#services`}
                className="group flex items-baseline justify-between gap-4 border-b border-border py-5 transition-colors hover:bg-surface/60 last:border-b-0 md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-meta text-[11px] text-muted-foreground">
                    {pillar.index}
                  </span>
                  <div>
                    <p className="font-display text-2xl tracking-[-0.01em] text-foreground">
                      {pillar.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {pillar.tagline}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
