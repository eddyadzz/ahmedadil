import Image from 'next/image';
import { SectionHeading } from '@/components/section-heading';
import { site } from '@/lib/content';

const portrait =
  'https://images.pexels.com/photos/34114598/pexels-photo-34114598.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const locationImage =
  'https://images.pexels.com/photos/17390683/pexels-photo-17390683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="04"
          eyebrow="About"
          title="A generalist by design, a specialist by demand."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="reveal relative lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden image-zoom">
              <Image
                src={portrait}
                alt="Portrait of Ahmed Adil in his studio"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-48 md:block lg:-right-8">
              <div className="relative aspect-square overflow-hidden border-4 border-background image-zoom">
                <Image
                  src={locationImage}
                  alt="Aerial view of Meedhoo, Raa Atoll, Maldives"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            <p className="reveal text-lg leading-relaxed md:text-xl">
              I&apos;m {site.name}, based in {site.location}. My work sits where
              paperwork meets paint meets code — a combination that turned out
              to be exactly what small businesses here needed.
            </p>
            <p className="reveal mt-6 leading-relaxed text-muted-foreground">
              Over the years I&apos;ve filed returns for traders who just wanted
              their evenings back, designed kits that clubs wear with pride, and
              built systems that replaced spreadsheets held together with hope.
              The common thread: practical work, done properly, with people who
              do what they say.
            </p>
            <p className="reveal mt-6 leading-relaxed text-muted-foreground">
              When I&apos;m not working, I&apos;m usually sketching jersey
              concepts nobody asked for, or exploring the atolls with a camera.
            </p>

            <dl className="reveal mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Based in
                </dt>
                <dd className="mt-1 font-medium">{site.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Working with
                </dt>
                <dd className="mt-1 font-medium">Businesses across the Maldives & remote</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Focus
                </dt>
                <dd className="mt-1 font-medium">Business services, identity, digital products</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Availability
                </dt>
                <dd className="mt-1 font-medium">Open for new projects</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
