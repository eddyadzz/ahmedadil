import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article
      className={cn(
        'group relative overflow-hidden image-zoom',
        project.height === 'tall' ? 'row-span-2 h-full min-h-[560px]' : 'h-full min-h-[320px]'
      )}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/70">
          <span>{project.category}</span>
          <span aria-hidden>—</span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl md:text-[1.7rem] leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:opacity-100 md:max-h-0 md:group-hover:max-h-32">
          {project.summary}
        </p>
      </div>

      <span
        className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
        aria-hidden
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </article>
  );
}
