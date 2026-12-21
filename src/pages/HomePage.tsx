import { Hero } from '../components/Hero';
import { WorkSection } from '../components/WorkSection';
import { ServicesSection } from '../components/ServicesSection';
import { AboutSection } from '../components/AboutSection';
import type { CaseStudy } from '../data/site';

interface HomePageProps {
  onSelectProject: (study: CaseStudy) => void;
}

export function HomePage({ onSelectProject }: HomePageProps) {
  return (
    <>
      <Hero />
      <WorkSection onSelectProject={onSelectProject} />
      <ServicesSection />
      <AboutSection />
    </>
  );
}
