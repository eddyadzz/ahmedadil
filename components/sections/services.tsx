'use client';

import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import type { ServicePillar, ServicePillarSlug } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ServicesProps {
  services: ServicePillar[];
}

export function Services({ services }: ServicesProps) {
  const [activeSlug, setActiveSlug] = useState<ServicePillarSlug>(
    services[0]?.slug ?? 'business-services'
  );

  const activeService =
    services.find((s) => s.slug === activeSlug) ?? services[0];

  const handleEnquireClick = (slug: ServicePillarSlug) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('ahmedadil:select-service', { detail: slug })
      );
      const target = document.getElementById('contact');
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="Practices"
              title="Three disciplines, one accountable partner."
            />
          </div>
          <Reveal className="lg:col-span-5 lg:pb-2" delay={100}>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Most founders juggle a compliance clerk, a freelance designer, and
              a software developer. Working across all three means your filings,
              brand, and digital tools reinforce one another from day one.
            </p>
          </Reveal>
        </div>

        {/* Interactive Editorial Index + Sticky Practice Dossier */}
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 columns: Hairline Interactive Rows */}
          <div className="border-t border-border lg:col-span-7">
            {services.map((service, idx) => {
              const isActive = service.slug === activeSlug;
              return (
                <Reveal key={service.id} delay={idx * 70}>
                  <div
                    className={cn(
                      'border-b border-border transition-colors',
                      isActive ? 'bg-surface/45' : 'hover:bg-surface/25'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveSlug(service.slug)}
                      aria-expanded={isActive}
                      className="flex w-full items-start justify-between gap-6 px-4 py-7 text-left sm:px-6 md:py-9"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span
                          className={cn(
                            'font-mono-meta text-xs transition-colors',
                            isActive ? 'text-primary' : 'text-muted-foreground'
                          )}
                        >
                          {service.index}
                        </span>
                        <div>
                          <h3 className="font-display text-3xl tracking-[-0.02em] text-foreground sm:text-4xl md:text-[2.65rem]">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 font-mono-meta text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                            {service.tagline}
                          </p>
                        </div>
                      </div>

                      <span
                        className={cn(
                          'mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border transition-colors',
                          isActive
                            ? 'border-ink bg-ink text-ink-foreground'
                            : 'border-border text-muted-foreground'
                        )}
                        aria-hidden
                      >
                        {isActive ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    {/* Expanded editorial narrative (and full mobile dossier) */}
                    {isActive && (
                      <div className="px-4 pb-8 pl-12 sm:px-6 sm:pl-[4.75rem]">
                        <p className="max-w-xl text-sm leading-[1.75] text-foreground/80 md:text-[15px]">
                          {service.description}
                        </p>

                        {/* Mobile-only deliverables list */}
                        <div className="mt-6 space-y-2.5 border-t border-border pt-5 lg:hidden">
                          <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                            Core Capabilities
                          </p>
                          <ul className="space-y-2">
                            {service.offerings.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-foreground"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-primary"
                                  aria-hidden
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => handleEnquireClick(service.slug)}
                            className="mt-4 inline-flex h-10 items-center gap-2 rounded-[2px] bg-ink px-5 text-xs font-medium uppercase tracking-[0.14em] text-ink-foreground"
                          >
                            Enquire about {service.shortTitle}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right 5 columns: Sticky Architectural Practice Dossier (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            {activeService && (
              <div className="sticky top-28 border border-border bg-card p-8 xl:p-10">
                <div className="flex items-center justify-between border-b border-border pb-4 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>DOSSIER · {activeService.index}</span>
                  <span>{activeService.shortTitle}</span>
                </div>

                <h4 className="mt-6 font-display text-3xl tracking-[-0.02em] text-foreground">
                  Scope & Deliverables
                </h4>

                <ul className="mt-6 divide-y divide-border border-y border-border">
                  {activeService.offerings.map((offering, index) => (
                    <li
                      key={offering}
                      className="flex items-baseline gap-4 py-3.5 text-sm text-foreground/90"
                    >
                      <span className="font-mono-meta text-[10px] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{offering}</span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 grid gap-4 text-sm">
                  <div>
                    <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Ideal for
                    </dt>
                    <dd className="mt-1 text-foreground/85">
                      {activeService.idealFor}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Typical cadence
                    </dt>
                    <dd className="mt-1 text-foreground/85">
                      {activeService.typicalTimeline}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => handleEnquireClick(activeService.slug)}
                  className="group mt-8 flex h-11 w-full items-center justify-between rounded-[2px] bg-ink px-5 text-xs font-medium uppercase tracking-[0.16em] text-ink-foreground transition-colors hover:bg-primary"
                >
                  <span>Enquire about {activeService.title}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
