import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/lib/types';

const accentClasses: Record<Service['accent'], string> = {
  sand: 'bg-[hsl(42_45%_88%)]',
  ocean: 'bg-[hsl(195_70%_45%)]',
  coral: 'bg-[hsl(14_80%_55%)]',
  ink: 'bg-[hsl(200_18%_8%)]',
};

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/#services`}
      className="group relative flex h-full flex-col overflow-hidden border border-border bg-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden image-zoom">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <span
          className={`absolute left-4 top-4 px-2.5 py-1 text-[11px] font-medium tracking-widest ${
            service.accent === 'ink'
              ? 'bg-ink text-ink-foreground'
              : 'bg-card/90 text-foreground'
          }`}
        >
          {service.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {service.tagline}
        </p>
        <h3 className="mt-3 font-display text-2xl md:text-3xl tracking-tight">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2">
          {service.offerings.map((offering) => (
            <li key={offering} className="flex items-start gap-2 text-sm">
              <span
                className={`mt-[7px] inline-block h-1 w-1 flex-shrink-0 ${accentClasses[service.accent]}`}
              />
              {offering}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium">
          Explore
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <span
        className={`absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accentClasses[service.accent]}`}
        aria-hidden
      />
      <span className="sr-only">{index + 1}</span>
    </Link>
  );
}
