import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { TeamPage } from './pages/TeamPage';
import { AboutPage } from './pages/AboutPage';
import { StartProjectPage } from './pages/StartProjectPage';
import { ContactPage } from './pages/ContactPage';
import { useTheme } from './hooks/useTheme';
import type { AppRoute } from './hooks/useRoute';
import type { CaseStudy } from './data/site';

function toAppRoute(pathname: string): AppRoute {
  if (pathname.startsWith('/work')) return '/work';
  if (pathname.startsWith('/services')) return '/services';
  if (pathname.startsWith('/team')) return '/team';
  if (pathname.startsWith('/about')) return '/about';
  if (pathname.startsWith('/start-project')) return '/start-project';
  if (pathname.startsWith('/contact')) return '/contact';
  return '/';
}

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
  const { pathname } = useLocation();
  const routerNavigate = useNavigate();

  const currentRoute = toAppRoute(pathname);

  const navigate = useCallback(
    (to: string) => {
      routerNavigate(to);
    },
    [routerNavigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-300">
        <ScrollManager />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          currentRoute={currentRoute}
          onNavigate={navigate}
        />
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero onNavigate={navigate} onSelectProject={setSelectedProject} />
                  <WorkSection onSelectProject={setSelectedProject} onNavigate={navigate} />
                  <ServicesSection />
                  <AboutSection onNavigate={navigate} />
                  <ContactSection />
                </>
              }
            />
            <Route
              path="/work"
              element={<WorkPage onSelectProject={setSelectedProject} onNavigate={navigate} />}
            />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/team" element={<TeamPage onNavigate={navigate} />} />
            <Route path="/about" element={<AboutPage onNavigate={navigate} />} />
            <Route path="/start-project" element={<StartProjectPage />} />
            <Route path="/contact" element={<ContactPage onNavigate={navigate} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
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

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
