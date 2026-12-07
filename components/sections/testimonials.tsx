'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { Reveal } from '@/components/reveal';
import type { Testimonial } from '@/lib/types';
import { cn } from '@/lib/utils';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex] ?? testimonials[0];

  if (!current) return null;

  const goPrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section className="py-24 md:py-32">
      <div className="container-editorial">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="06"
            eyebrow="Selected Testimonials"
            title="Client perspectives."
          />

          {/* Understated pagination controls */}
          <div className="flex items-center gap-4">
            <span className="font-mono-meta text-xs tracking-[0.2em] text-muted-foreground">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(testimonials.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-border text-foreground transition-colors hover:bg-surface"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-border text-foreground transition-colors hover:bg-surface"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Single oversized editorial pull-quote — zero boxed quote cards */}
        <Reveal delay={80}>
          <div className="mt-14 border-y border-border py-12 md:mt-16 md:py-16">
            <figure className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <blockquote className="font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.18] tracking-[-0.02em] text-foreground lg:col-span-9">
                “{current.quote}”
              </blockquote>

              <figcaption className="flex flex-col gap-1 border-t border-border pt-5 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="text-base font-medium text-foreground">
                  {current.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {current.role}, {current.company}
                </p>
                <p className="mt-3 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-primary">
                  {current.discipline} · {current.year}
                </p>
              </figcaption>
            </figure>
          </div>
        </Reveal>

        {/* Quiet numbered selector index */}
        <div
          className="mt-6 grid gap-3 sm:grid-cols-3"
          role="tablist"
          aria-label="Select client testimonial"
        >
          {testimonials.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'flex items-baseline justify-between border-t-2 pt-4 text-left transition-colors',
                  isSelected
                    ? 'border-foreground text-foreground'
                    : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
                )}
              >
                <div>
                  <p className="text-sm font-medium">{item.company}</p>
                  <p className="mt-0.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] opacity-70">
                    {item.discipline}
                  </p>
                </div>
                <span className="font-mono-meta text-[11px]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
