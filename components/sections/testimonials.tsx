import { Quote } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { testimonials } from '@/lib/content';

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="06"
          eyebrow="Testimonials"
          title="In their words."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <figure
              key={testimonial.id}
              className="reveal flex h-full flex-col border border-border bg-card p-8"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <Quote className="h-6 w-6 text-primary/40" aria-hidden />
              <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed tracking-tight">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-5">
                <p className="text-sm font-medium">{testimonial.name}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {testimonial.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
