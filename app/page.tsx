import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Work } from '@/components/sections/work';
import { Ventures } from '@/components/sections/ventures';
import { About } from '@/components/sections/about';
import { Process } from '@/components/sections/process';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <Ventures />
      <About />
      <Process />
      <Testimonials />
      <Contact />
    </>
  );
}
