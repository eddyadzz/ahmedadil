import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { stats } from '@/lib/content';

const heroImage =
  'https://images.pexels.com/photos/1450355/pexels-photo-1450355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-40">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="reveal flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-px w-8 bg-border" aria-hidden />
              Business. Design. Technology.
            </p>
            <h1 className="reveal mt-6 font-display text-[2.75rem] leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]">
              Helping businesses get started,{' '}
              <span className="italic text-primary">get seen</span>, and get
              organized.
            </h1>
            <p className="reveal mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I&apos;m Ahmed Adil — a business solutions professional, creative
              designer and digital product builder based in the Maldives. One
              point of contact for paperwork, brand and software.
            </p>
            <div className="reveal mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90"
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/#work"
                className="link-underline inline-flex h-12 items-center text-sm font-medium"
              >
                View selected work
              </Link>
            </div>
          </div>

          <div className="reveal lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[3/4] image-zoom">
              <Image
                src={heroImage}
                alt="Aerial view of Maldivian atolls and turquoise water"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Malé, Maldives — 4.17°N, 73.51°E
            </p>
          </div>
        </div>

        <dl className="reveal mt-16 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border md:mt-24 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card px-6 py-8 md:px-8">
              <dt className="order-2 mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-3xl md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex justify-center md:mt-14">
          <ArrowDown className="h-5 w-5 animate-bounce text-muted-foreground" aria-hidden />
        </div>
      </div>
    </section>
  );
}
