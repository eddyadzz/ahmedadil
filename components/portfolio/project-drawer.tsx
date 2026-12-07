'use client';

import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import type { PortfolioProject } from '@/lib/types';
import { ProjectSpecimen } from '@/components/portfolio/project-specimens';

interface ProjectDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col overflow-y-auto border-l border-ink-border bg-ink text-ink-foreground shadow-2xl focus:outline-none">
          {project && (
            <>
              {/* Sticky header */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-ink-border bg-ink/95 px-6 py-4 backdrop-blur-md sm:px-8">
                <div className="flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                  <span>{project.category}</span>
                  <span aria-hidden>·</span>
                  <span>{project.year}</span>
                </div>
                <Dialog.Close
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-ink-border text-ink-muted transition-colors hover:border-ink-foreground/40 hover:text-ink-foreground"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </Dialog.Close>
              </div>

              {/* Full visual specimen */}
              <div className="group border-b border-ink-border">
                <div className="min-h-[380px] w-full sm:min-h-[430px]">
                  <ProjectSpecimen project={project} interactive />
                </div>
              </div>

              {/* Editorial case details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <Dialog.Title className="font-display text-4xl leading-[1.02] tracking-[-0.02em] sm:text-5xl">
                    {project.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-4 text-base leading-relaxed text-ink-foreground/85">
                    {project.summary}
                  </Dialog.Description>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {project.narrative}
                  </p>

                  <dl className="mt-8 grid gap-6 border-t border-ink-border pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        Client
                      </dt>
                      <dd className="mt-1.5 text-sm text-ink-foreground">
                        {project.client}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        Deliverables
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.deliverables.map((item) => (
                          <span
                            key={item}
                            className="border border-ink-border px-2.5 py-1 font-mono-meta text-[10px] text-ink-foreground/80"
                          >
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink-border pt-6">
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={onClose}
                    className="editorial-link font-mono-meta text-xs uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink-foreground"
                  >
                    Open full case page
                  </Link>
                  <Link
                    href="/#contact"
                    onClick={onClose}
                    className="group inline-flex h-10 items-center gap-2 rounded-[2px] bg-ink-foreground px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-white"
                  >
                    Request similar work
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
