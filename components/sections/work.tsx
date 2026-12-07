import { SectionHeading } from '@/components/section-heading';
import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/content';

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="scroll-mt-24 bg-ink py-24 text-ink-foreground md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="02"
          eyebrow="Selected work"
          title="A portfolio built on variety."
          description="Jerseys, identities, artwork and software — every project gets the same care, whatever the medium."
          dark
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <div
              key={project.id}
              className={`reveal ${i === 0 ? 'md:row-span-2' : ''}`}
              style={{ transitionDelay: `${(i % 3) * 90}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {rest.map((project, i) => (
            <div key={project.id} className="reveal" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink-foreground/15 pt-8 text-xs uppercase tracking-[0.2em] text-ink-foreground/50 sm:grid-cols-3 lg:grid-cols-6">
          {['Custom Jerseys', 'Logo & Branding', 'Canvas & Print', 'Vectorization', 'Digital Products', 'Websites & Systems'].map(
            (category) => (
              <p key={category}>{category}</p>
            )
          )}
        </div>
      </div>
    </section>
  );
}
