'use client';

import { useMemo, useState } from 'react';
import { SectionHeading } from '@/components/section-heading';
import { ProjectCard } from '@/components/project-card';
import { ProjectDrawer } from '@/components/portfolio/project-drawer';
import { Reveal } from '@/components/reveal';
import type { PortfolioCategorySlug, PortfolioProject } from '@/lib/types';
import { cn } from '@/lib/utils';

interface WorkProps {
  projects: PortfolioProject[];
  categories: { slug: 'all' | PortfolioCategorySlug; label: string }[];
}

/**
 * Asymmetric 12-column editorial span pattern when viewing all work,
 * giving the gallery varied architectural rhythm rather than uniform boxes.
 */
function getEditorialSpanClass(index: number, isAllView: boolean): string {
  if (!isAllView) {
    return 'lg:col-span-6';
  }
  const pattern = [
    'lg:col-span-5', // 01 Tall Jersey
    'lg:col-span-7', // 02 Landscape Brand Identity
    'lg:col-span-7', // 03 Landscape Vectorization Before/After
    'lg:col-span-5', // 04 Tall Canvas Gallery Print
    'lg:col-span-12', // 05 Wide Digital Product Feature
    'lg:col-span-7', // 06 Landscape Operations Platform
    'lg:col-span-5', // 07 Square Tournament Jersey
    'lg:col-span-12', // 08 Editorial Website Feature
  ];
  return pattern[index % pattern.length] ?? 'lg:col-span-6';
}

export function Work({ projects, categories }: WorkProps) {
  const [activeCategory, setActiveCategory] = useState<
    'all' | PortfolioCategorySlug
  >('all');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.categorySlug === activeCategory);
  }, [activeCategory, projects]);

  const countByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const p of projects) {
      counts[p.categorySlug] = (counts[p.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  return (
    <section
      id="work"
      className="scroll-mt-24 bg-ink py-24 text-ink-foreground grain-surface md:py-32"
    >
      <div className="container-editorial">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Selected Portfolio"
            title="Craft across mediums."
            description="Every discipline presented in its natural frame — interactive kit editions, tactile brand marks, gallery prints, vector restorations, and live software."
            dark
          />
        </div>

        {/* Interactive discipline filter tabs */}
        <Reveal delay={100}>
          <div
            className="mt-12 flex flex-wrap gap-x-2 gap-y-2 border-y border-ink-border py-4"
            role="tablist"
            aria-label="Filter portfolio by discipline"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              const count = countByCategory[cat.slug] ?? 0;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-[2px] px-3.5 py-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] transition-colors',
                    isSelected
                      ? 'bg-ink-foreground text-ink'
                      : 'text-ink-muted hover:bg-ink-surface hover:text-ink-foreground'
                  )}
                >
                  <span>{cat.label}</span>
                  <span className="opacity-55">{String(count).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric editorial masonry grid */}
        <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          {visibleProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={(idx % 3) * 70}
              className={getEditorialSpanClass(idx, activeCategory === 'all')}
            >
              <ProjectCard
                project={project}
                onInspect={(p) => setSelectedProject(p)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Editorial Case Study Slide-Over Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
