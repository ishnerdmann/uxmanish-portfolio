import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import AboutExperiencePage from './components/AboutExperiencePage';
import WorkSection from './components/WorkSection';
import AISection from './components/AISection';
import VideosSection from './components/VideosSection';
import PatentsSection from './components/PatentsSection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';
import PanDeliciousCaseStudy from './components/PanDeliciousCaseStudy';
import RishiverseCaseStudy from './components/RishiverseCaseStudy';
import HMCaseStudy from './components/HMCaseStudy';
import SlatesyCaseStudy from './components/SlatesyCaseStudy';

export default function App() {
  const [isLight, setIsLight] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname || '';
      const h = window.location.hash || '';
      if (p.startsWith('/work') || h.startsWith('#/work')) {
        return true;
      }
    }
    return false;
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentView, setCurrentView] = useState('home');

  // Handle route changes (both pathname and hash, e.g. /work/rishiverse, /work/bounty)
  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash || '';
      const path = window.location.pathname || '';

      if (hash === '#/about-experience' || path === '/about-experience') {
        setCurrentView('about-experience');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (
        hash === '#/work/hm' ||
        hash === '#/work/hm/' ||
        hash === '#/work/hm-case-study' ||
        hash === '#/work/h-and-m' ||
        path === '/work/hm' ||
        path === '/work/hm/' ||
        path === '/work/hm-case-study' ||
        path === '/work/h-and-m'
      ) {
        setCurrentView('work-hm');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (
        hash === '#/work/slatesy' ||
        hash === '#/work/slatesy/' ||
        path === '/work/slatesy' ||
        path === '/work/slatesy/'
      ) {
        setCurrentView('work-slatesy');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (
        hash === '#/work/rishiverse' ||
        hash === '#/work/rishihood' ||
        hash === '#/work/rishi' ||
        path === '/work/rishiverse' ||
        path === '/work/rishihood' ||
        path === '/work/rishi'
      ) {
        setCurrentView('work-rishiverse');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (
        hash === '#/work/bounty' ||
        hash === '#/work/pan-delicious' ||
        hash === '#/work/pan' ||
        hash.startsWith('#/work') ||
        path === '/work/bounty' ||
        path === '/work/pan-delicious' ||
        path.startsWith('/work')
      ) {
        setCurrentView('work-pan-delicious');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setCurrentView('home');
      }
    };

    handleRoute();
    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('popstate', handleRoute);
    return () => {
      window.removeEventListener('hashchange', handleRoute);
      window.removeEventListener('popstate', handleRoute);
    };
  }, []);

  // Sync dark/light class on document root
  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [isLight]);

  const toggleTheme = () => {
    setIsLight((prev) => !prev);
  };

  const navigateToHome = (targetId) => {
    window.history.pushState(null, '', '/');
    setCurrentView('home');
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const yOffset = -80;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans ${
        currentView === 'work-pan-delicious' || currentView === 'work-rishiverse' || currentView === 'work-hm' || currentView === 'work-slatesy'
          ? isLight
            ? 'bg-[#FFFFFF] text-[#111111]'
            : 'bg-[#141413] text-[#F3F2EE]'
          : isLight
          ? 'bg-[#FAF9F5] text-[#191817] selection:bg-[#789440]/30 selection:text-[#191817]'
          : 'bg-[#141413] text-[#F3F2EE] selection:bg-[#789440]/30 selection:text-[#FFFFFF]'
      }`}
    >
      {/* Fixed Pill Navbar only on non-case-study pages */}
      {currentView !== 'work-pan-delicious' && currentView !== 'work-rishiverse' && currentView !== 'work-hm' && currentView !== 'work-slatesy' && (
        <Navbar
          isLight={isLight}
          onToggleTheme={toggleTheme}
          currentView={currentView}
          onNavigateHome={navigateToHome}
        />
      )}

      {currentView === 'about-experience' ? (
        <main className="w-full animate-fade-in">
          <AboutExperiencePage
            isLight={isLight}
            onBackToHome={() => navigateToHome('about')}
          />
        </main>
      ) : currentView === 'work-hm' ? (
        <main className={`w-full animate-fade-in transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-[#0E0E0D]'}`}>
          <HMCaseStudy
            isLight={isLight}
            onToggleTheme={toggleTheme}
            onBack={() => navigateToHome('work')}
            onNavigateSection={(sec) => navigateToHome(sec)}
          />
        </main>
      ) : currentView === 'work-slatesy' ? (
        <main className={`w-full animate-fade-in transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-[#08080A]'}`}>
          <SlatesyCaseStudy
            isLight={isLight}
            onToggleTheme={toggleTheme}
            onBack={() => navigateToHome('work')}
            onNavigateSection={(sec) => navigateToHome(sec)}
          />
        </main>
      ) : currentView === 'work-rishiverse' ? (
        <main className={`w-full animate-fade-in transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-[#141413]'}`}>
          <RishiverseCaseStudy
            isLight={isLight}
            onToggleTheme={toggleTheme}
            onBack={() => navigateToHome('work')}
            onNavigateSection={(sec) => navigateToHome(sec)}
          />
        </main>
      ) : currentView === 'work-pan-delicious' ? (
        <main className={`w-full animate-fade-in transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-[#141413]'}`}>
          <PanDeliciousCaseStudy
            isLight={isLight}
            onToggleTheme={toggleTheme}
            onBack={() => navigateToHome('work')}
            onNavigateSection={(sec) => navigateToHome(sec)}
          />
        </main>
      ) : (
        /* Main Page Sections matching apoorvgupta.com */
        <main className="w-full">
          {/* 1. Hero with Typewriter & Interactive Character SVG */}
          <Hero isLight={isLight} />

          {/* 2. About & Strategic Metrics */}
          <AboutSection isLight={isLight} />

          {/* 3. Selected Work / Case Studies */}
          <WorkSection
            isLight={isLight}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />

          {/* 4. AI Stuff / Interactive Arcade & Synthesizer */}
          <AISection isLight={isLight} />

          {/* 5. Speaking & Videos */}
          <VideosSection isLight={isLight} />

          {/* 6. Patents & Research */}
          <PatentsSection isLight={isLight} />

          {/* 7. Contact & Footer */}
          <ContactFooter isLight={isLight} />
        </main>
      )}

      {/* Case Study Modal Drawer */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isLight={isLight}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
