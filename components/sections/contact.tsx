import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { site } from '@/lib/content';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ink py-24 text-ink-foreground md:py-32">
      <div className="container-wide">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-ink-foreground/60">
              <span className="h-px w-8 bg-ink-foreground/30" aria-hidden />
              07 — Contact
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Let&apos;s talk about what you&apos;re building.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-foreground/65">
              Whether it&apos;s a filing deadline, a brand refresh or a tool you
              wish existed — send a note and I&apos;ll reply within a day.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="group mt-10 inline-flex items-center gap-3 border-b border-ink-foreground/30 pb-2 font-display text-2xl tracking-tight transition-colors hover:border-ink-foreground md:text-3xl"
            >
              {site.email}
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <div className="reveal border border-ink-foreground/15 p-8">
              <Mail className="h-5 w-5 text-ink-foreground/60" aria-hidden />
              <h3 className="mt-4 font-display text-xl">Email</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/60">
                Best for project enquiries and detailed briefs. Include as much
                context as you like.
              </p>
            </div>
            <div className="reveal border border-ink-foreground/15 p-8" style={{ transitionDelay: '90ms' }}>
              <MapPin className="h-5 w-5 text-ink-foreground/60" aria-hidden />
              <h3 className="mt-4 font-display text-xl">Location</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/60">
                {site.location} — working with clients across the Maldives and
                remotely worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
