import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Work } from '@/components/sections/work';
import { Ventures } from '@/components/sections/ventures';
import { About } from '@/components/sections/about';
import { Process } from '@/components/sections/process';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';
import {
  getPortfolioCategories,
  getPortfolioProjects,
  getProcessStages,
  getServices,
  getSiteProfile,
  getTestimonials,
  getVentures,
} from '@/lib/repository';

export default function Home() {
  const site = getSiteProfile();
  const services = getServices();
  const categories = getPortfolioCategories();
  const projects = getPortfolioProjects();
  const ventures = getVentures();
  const processStages = getProcessStages();
  const testimonials = getTestimonials();

  return (
    <>
      <Hero site={site} services={services} />
      <Services services={services} />
      <Work projects={projects} categories={categories} />
      <Ventures ventures={ventures} />
      <About site={site} />
      <Process stages={processStages} />
      <Testimonials testimonials={testimonials} />
      <Contact site={site} services={services} />
    </>
  );
}
