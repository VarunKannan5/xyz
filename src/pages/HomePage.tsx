import { Hero } from '../components/Hero';
import { WorkSection } from '../components/WorkSection';
import { ServicesSection } from '../components/ServicesSection';
import { AboutSection } from '../components/AboutSection';
import type { CaseStudy } from '../data/site';

interface HomePageProps {
  onSelectProject: (study: CaseStudy) => void;
  onNavigate: (to: string) => void;
}

export function HomePage({ onSelectProject, onNavigate }: HomePageProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} onSelectProject={onSelectProject} />
      <WorkSection onSelectProject={onSelectProject} onNavigate={onNavigate} />
      <ServicesSection />
      <AboutSection onNavigate={onNavigate} />
    </>
  );
}
