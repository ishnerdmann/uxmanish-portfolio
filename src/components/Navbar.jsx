import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LeverSwitch from './LeverSwitch';
import { soundEngine } from '../utils/audioSystem';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Process', href: '#process' },
  { name: 'Videos', href: '#videos' },
  { name: 'Patents', href: '#patents' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ isLight, onToggleTheme, currentView = "home", onNavigateHome }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 30);

      // Scroll progress
      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (winHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollY / winHeight) * 100)));
      }

      // Active section detection
      const sections = ['hero', 'about', 'work', 'process', 'ai-stuff', 'videos', 'patents', 'contact'];
      const currentPos = scrollY + 220;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (currentPos >= top && currentPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    soundEngine.playPop();
    setIsMobileMenuOpen(false);
    if (currentView !== 'home') {
      if (onNavigateHome) {
        onNavigateHome(id);
      } else {
        window.location.hash = '';
      }
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    soundEngine.playPop();
    if (currentView !== 'home') {
      if (onNavigateHome) {
        onNavigateHome('hero');
      } else {
        window.location.hash = '';
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative w-full max-w-5xl rounded-full transition-all duration-300 border ${
          isLight
            ? 'bg-[#FFFFFF]/90 border-[#E8E6DF] shadow-[0_10px_35px_-10px_rgba(0,0,0,0.08)]'
            : 'bg-[#181715]/92 border-[#2E2C28] shadow-2xl shadow-black/50'
        } backdrop-blur-xl px-3.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2.5 sm:gap-4 md:gap-5`}
      >
        {/* Brand / Logo */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 cursor-pointer focus:outline-none pl-1"
        >
          <span
            className={`font-display font-semibold text-sm sm:text-base tracking-tight transition-colors ${
              isLight ? 'text-[#191817]' : 'text-[#FFFFFF]'
            }`}
          >
            Manish Joshi
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const sectionKey = item.href.replace('#', '');
            const isActive = activeSection === sectionKey;
            return (
              <button
                key={item.name}
                onClick={() => scrollTo(sectionKey)}
                className={`relative px-3 py-1 text-xs lg:text-[13px] font-normal transition-colors rounded-full cursor-pointer focus:outline-none ${
                  isActive
                    ? isLight
                      ? 'text-[#191817] font-medium'
                      : 'text-[#FFFFFF] font-medium'
                    : isLight
                    ? 'text-[#6B6860] hover:text-[#191817]'
                    : 'text-[#9E9C94] hover:text-[#F3F2EE]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBubble"
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isLight ? 'bg-[#EFECE6]' : 'bg-[#2A2824]'
                    }`}
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  />
                )}
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Section: Lever Switch & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LeverSwitch isLight={isLight} onToggle={onToggleTheme} />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-1.5 rounded-full border transition-colors ${
              isLight
                ? 'border-[#E8E6DF] text-[#191817] bg-[#F7F5EE]'
                : 'border-[#2E2C28] text-[#F3F2EE] bg-[#23221E]'
            }`}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto absolute top-20 left-4 right-4 rounded-2xl p-4 border md:hidden backdrop-blur-2xl shadow-2xl ${
              isLight ? 'bg-[#FFFFFF]/95 border-[#E8E6DF]' : 'bg-[#1C1B18]/95 border-[#2E2C28]'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const sectionKey = item.href.replace('#', '');
                const isActive = activeSection === sectionKey;
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollTo(sectionKey)}
                    className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? isLight
                          ? 'bg-[#EFECE6] text-[#191817]'
                          : 'bg-[#2A2824] text-[#FFFFFF]'
                        : isLight
                        ? 'text-[#6B6860] hover:text-[#191817]'
                        : 'text-[#9E9C94] hover:text-[#F3F2EE]'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
