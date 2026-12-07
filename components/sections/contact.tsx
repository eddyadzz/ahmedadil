'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import type { ServicePillar, ServicePillarSlug, SiteProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ContactProps {
  site: SiteProfile;
  services: ServicePillar[];
}

type PillarSelection = ServicePillarSlug | 'multi';

export function Contact({ site, services }: ContactProps) {
  const [selectedPillar, setSelectedPillar] =
    useState<PillarSelection>('business-services');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<ServicePillarSlug>;
      if (custom.detail) {
        setSelectedPillar(custom.detail);
        setSubmitted(false);
      }
    };
    window.addEventListener('ahmedadil:select-service', handler);
    return () =>
      window.removeEventListener('ahmedadil:select-service', handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-ink py-24 text-ink-foreground grain-surface md:py-32"
    >
      <div className="container-editorial">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 cols: Editorial invitation & direct contact channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Reveal>
                <p className="font-mono-meta flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                  <span>07</span>
                  <span className="h-px w-8 bg-ink-border" aria-hidden />
                  <span>Enquiry</span>
                </p>
              </Reveal>

              <Reveal variant="mask" delay={60}>
                <h2 className="mt-5 font-display text-[clamp(2.65rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.03em] text-ink-foreground">
                  Let&apos;s discuss what you&apos;re{' '}
                  <em className="italic">building.</em>
                </h2>
              </Reveal>

              <Reveal delay={120}>
                <p className="mt-6 max-w-md text-base leading-[1.75] text-ink-muted">
                  Whether it&apos;s a registration or GST filing, a club kit or
                  brand identity, or a digital product — share a brief note and
                  I will reply within one business day.
                </p>
              </Reveal>
            </div>

            <Reveal delay={180}>
              <div className="mt-12 space-y-6 border-t border-ink-border pt-8">
                <div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="group mt-1.5 inline-flex items-center gap-2 font-display text-2xl tracking-[-0.01em] text-ink-foreground transition-colors hover:text-white md:text-3xl"
                  >
                    {site.email}
                    <ArrowUpRight className="h-5 w-5 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-foreground" />
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-ink-border pt-6">
                  <div>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      WhatsApp (MV)
                    </p>
                    <a
                      href={site.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link mt-1 inline-block text-sm text-ink-foreground/90"
                    >
                      {site.whatsappDisplay}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      Studio Base
                    </p>
                    <p className="mt-1 text-sm text-ink-foreground/90">
                      {site.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right 6 cols (offset 1): Minimalist underline-input enquiry form */}
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-ink-border bg-ink-surface/70 p-7 sm:p-10">
              {submitted ? (
                <div className="flex min-h-[380px] flex-col justify-between py-4">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-ink-border bg-ink text-ink-foreground">
                      <Check className="h-4 w-4" />
                    </span>
                    <h3 className="mt-6 font-display text-4xl tracking-[-0.02em] text-ink-foreground">
                      Enquiry noted, {name.split(' ')[0]}.
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
                      Thank you for reaching out. Your note regarding{' '}
                      <span className="text-ink-foreground">
                        {services.find((s) => s.slug === selectedPillar)
                          ?.title ?? 'a multi-disciplinary project'}
                      </span>{' '}
                      is ready — I typically respond within 24 hours.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 border-t border-ink-border pt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="editorial-link font-mono-meta text-[11px] uppercase tracking-[0.18em] text-ink-foreground"
                    >
                      Send another enquiry
                    </button>
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(
                        `Project enquiry from ${name}`
                      )}&body=${encodeURIComponent(message)}`}
                      className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-ink-muted hover:text-ink-foreground"
                    >
                      Open in mail app →
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      01 · Area of Interest
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {services.map((service) => {
                        const active = selectedPillar === service.slug;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedPillar(service.slug)}
                            className={cn(
                              'rounded-[2px] border px-3.5 py-2 font-mono-meta text-[11px] uppercase tracking-[0.14em] transition-colors',
                              active
                                ? 'border-ink-foreground bg-ink-foreground text-ink'
                                : 'border-ink-border text-ink-muted hover:border-ink-foreground/40 hover:text-ink-foreground'
                            )}
                          >
                            {service.shortTitle}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        aria-pressed={selectedPillar === 'multi'}
                        onClick={() => setSelectedPillar('multi')}
                        className={cn(
                          'rounded-[2px] border px-3.5 py-2 font-mono-meta text-[11px] uppercase tracking-[0.14em] transition-colors',
                          selectedPillar === 'multi'
                            ? 'border-ink-foreground bg-ink-foreground text-ink'
                            : 'border-ink-border text-ink-muted hover:border-ink-foreground/40 hover:text-ink-foreground'
                        )}
                      >
                        Multiple
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted"
                      >
                        02 · Your Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ahmed / Company name"
                        className="mt-2 w-full border-b border-ink-border bg-transparent pb-2.5 text-sm text-ink-foreground placeholder:text-ink-muted/50 focus:border-ink-foreground focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted"
                      >
                        03 · Email Address
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.mv"
                        className="mt-2 w-full border-b border-ink-border bg-transparent pb-2.5 text-sm text-ink-foreground placeholder:text-ink-muted/50 focus:border-ink-foreground focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-brief"
                      className="block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted"
                    >
                      04 · Project Brief
                    </label>
                    <textarea
                      id="enquiry-brief"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me briefly what you need — filing deadline, kit or brand scope, or digital product idea..."
                      className="mt-2 w-full resize-none border-b border-ink-border bg-transparent pb-2.5 text-sm leading-relaxed text-ink-foreground placeholder:text-ink-muted/50 focus:border-ink-foreground focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Replies within 24h · MVT (UTC+5)
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex h-11 items-center gap-2.5 rounded-[2px] bg-ink-foreground px-6 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-white"
                    >
                      Send enquiry
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
