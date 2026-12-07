'use client';

import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '@/lib/types';
import { ProjectSpecimen } from '@/components/portfolio/project-specimens';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: PortfolioProject;
  onInspect: (project: PortfolioProject) => void;
  className?: string;
}

const aspectHeightMap: Record<PortfolioProject['aspect'], string> = {
  tall: 'min-h-[430px] sm:min-h-[490px]',
  wide: 'min-h-[340px] sm:min-h-[380px]',
  landscape: 'min-h-[350px] sm:min-h-[395px]',
  square: 'min-h-[370px] sm:min-h-[420px]',
};

export function ProjectCard({
  project,
  onInspect,
  className,
}: ProjectCardProps) {
  return (
    <article className={cn('group flex flex-col', className)}>
      {/* Clean artwork stage — zero text overlays or dark bottom gradients covering the craft */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onInspect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onInspect(project);
          }
        }}
        aria-label={`Inspect ${project.title} case study`}
        className={cn(
          'relative w-full cursor-pointer overflow-hidden border border-ink-border transition-colors duration-300 group-hover:border-ink-foreground/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-foreground',
          aspectHeightMap[project.aspect]
        )}
      >
        <ProjectSpecimen project={project} interactive />
      </div>

      {/* Crisp editorial caption placed cleanly below the specimen */}
      <div className="mt-4 flex items-start justify-between gap-4 border-t border-ink-border/70 pt-3.5">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-left focus-visible:outline-none"
          >
            <h3 className="font-display text-2xl leading-tight tracking-[-0.015em] text-ink-foreground transition-colors group-hover:text-white md:text-[1.75rem]">
              {project.title}
            </h3>
          </button>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-ink-muted">
            {project.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2 pt-1">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            {project.category} · {project.year}
          </span>
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-ink-foreground/75 transition-colors hover:text-white"
          >
            Inspect
            <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
