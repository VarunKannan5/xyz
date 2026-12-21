import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { useTheme } from './hooks/useTheme';
import type { CaseStudy } from './data/site';

export function App() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-300">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <WorkSection onSelectProject={setSelectedProject} />
          <ServicesSection />
          <AboutSection />
          <ContactSection />
        </main>
        <Footer />
        <CaseStudyModal
          study={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
