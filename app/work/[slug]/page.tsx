import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  getPortfolioProjectBySlug,
  getPortfolioProjects,
} from '@/lib/repository';
import { ProjectSpecimen } from '@/components/portfolio/project-specimens';

export function generateStaticParams() {
  return getPortfolioProjects().map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getPortfolioProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found — Ahmed Adil' };
  return {
    title: `${project.title} — Ahmed Adil`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getPortfolioProjectBySlug(params.slug);
  if (!project) notFound();

  const allProjects = getPortfolioProjects();
  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <article className="bg-ink pb-24 pt-28 text-ink-foreground grain-surface md:pt-36">
      <div className="container-editorial">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to selected work
        </Link>

        <header className="mt-10 grid gap-8 border-b border-ink-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.96] tracking-[-0.03em]">
              {project.title}
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-ink-foreground/80">
              {project.summary}
            </p>
          </div>
        </header>

        {/* Full-bleed interactive specimen frame */}
        <div className="group mt-10 border border-ink-border">
          <div className="min-h-[420px] sm:min-h-[540px]">
            <ProjectSpecimen project={project} interactive />
          </div>
        </div>

        {/* Narrative + Metadata */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              Project Notes
            </p>
            <p className="mt-4 font-display text-2xl leading-snug tracking-[-0.015em] text-ink-foreground sm:text-3xl">
              {project.narrative}
            </p>
          </div>

          <dl className="divide-y divide-ink-border border-y border-ink-border lg:col-span-4 lg:col-start-9">
            <div className="py-4">
              <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Client
              </dt>
              <dd className="mt-1 text-sm text-ink-foreground">
                {project.client}
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Discipline
              </dt>
              <dd className="mt-1 text-sm text-ink-foreground">
                {project.category}
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Deliverables
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.deliverables.map((item) => (
                  <span
                    key={item}
                    className="border border-ink-border px-2.5 py-1 font-mono-meta text-[10px] text-ink-foreground/85"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* Next project navigation */}
        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-ink-border pt-10">
            <div>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Next Project
              </p>
              <Link
                href={`/work/${nextProject.slug}`}
                className="group mt-2 inline-flex items-center gap-3 font-display text-3xl tracking-[-0.02em] text-ink-foreground transition-colors hover:text-white sm:text-4xl"
              >
                {nextProject.title}
                <ArrowUpRight className="h-6 w-6 text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
              </Link>
            </div>

            <Link
              href="/#contact"
              className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-ink-foreground px-6 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-white"
            >
              Start a similar project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
