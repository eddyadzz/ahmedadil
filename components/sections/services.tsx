import { ServiceCard } from '@/components/service-card';
import { SectionHeading } from '@/components/section-heading';
import { services } from '@/lib/content';

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="01"
            eyebrow="What I do"
            title="Three practices, one point of contact."
            description="Business services, creative design and digital solutions — each strong on its own, stronger together."
          />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div key={service.id} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
