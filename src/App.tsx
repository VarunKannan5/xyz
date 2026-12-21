import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { WorkPage } from './pages/WorkPage';
import { TeamPage } from './pages/TeamPage';
import { AboutPage } from './pages/AboutPage';
import { useTheme } from './hooks/useTheme';
import { useRoute } from './hooks/useRoute';
import type { CaseStudy } from './data/site';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { route, navigate } = useRoute();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-300">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          currentRoute={route}
          onNavigate={navigate}
        />
        <main>
          {route === '/work' ? (
            <WorkPage
              onSelectProject={setSelectedProject}
              onNavigate={navigate}
            />
          ) : route === '/team' ? (
            <TeamPage onNavigate={navigate} />
          ) : route === '/about' ? (
            <AboutPage onNavigate={navigate} />
          ) : (
            <>
              <Hero
                onNavigate={navigate}
                onSelectProject={setSelectedProject}
              />
              <WorkSection
                onSelectProject={setSelectedProject}
                onNavigate={navigate}
              />
              <ServicesSection />
              <AboutSection onNavigate={navigate} />
              <ContactSection />
            </>
          )}
        </main>
        <Footer onNavigate={navigate} />
        <CaseStudyModal
          study={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
          onNavigateRoute={navigate}
        />
      </div>
    </MotionConfig>
  );
}
