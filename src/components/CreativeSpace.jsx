import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import CanvasBg from './CanvasBg';

export default function CreativeSpace({ projects, onSelectProject }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeProject = projects[currentIndex] || projects[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') handleNext();
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [projects.length]);

  return (
    <div className="relative w-full h-[100dvh] bg-white overflow-hidden flex flex-col justify-between select-none">
      {/* 3D WebGL Background Canvas */}
      <CanvasBg currentSlideIndex={currentIndex} />

      {/* Side Typography Overlays (Gionatan Nese — Multi-Disciplinary Designer) */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-[7%] pointer-events-none z-10 max-md:hidden">
        {/* Left Side typography */}
        <div className="flex gap-2 text-[14px] leading-tight font-lay text-black tracking-tight font-normal">
          <span>Gionatan</span>
          <span>Nese</span>
        </div>

        {/* Right Side typography */}
        <div className="flex gap-2 text-[14px] leading-tight font-teodor italic text-black/80 tracking-normal">
          <span>Multi-Disciplinary</span>
          <span>Designer</span>
        </div>
      </div>

      {/* Center Slide Container */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 pt-16 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -10 }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            className="flex flex-col items-center max-w-xl w-full text-center group cursor-pointer"
            onClick={() => onSelectProject(activeProject)}
          >
            {/* Card Media Preview */}
            <div className="relative w-full max-w-[340px] sm:max-w-[440px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl bg-neutral-100 mb-6 transition-all duration-500 ease-out group-hover:scale-[1.02] border border-black/5">
              {activeProject.type === 'video' ? (
                <video
                  src={activeProject.mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <img
                  src={activeProject.mediaUrl}
                  alt={activeProject.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}

              {/* View Case Hover Badge */}
              <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="px-5 py-2.5 bg-white/90 backdrop-blur-md text-black font-lay text-[11px] uppercase tracking-widest rounded-full shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <Eye className="w-3.5 h-3.5" /> View Case
                </span>
              </div>
            </div>

            {/* Project Title & Subtitle */}
            <h2 className="font-teodor text-3xl sm:text-4xl text-black font-normal tracking-tight mb-1 group-hover:opacity-75 transition-opacity">
              {activeProject.title}
            </h2>
            <p className="font-lay text-xs text-black/50 font-normal tracking-wide">
              {activeProject.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Slide Controls & Action Button */}
        <div className="relative z-30 flex items-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="p-3 rounded-full bg-neutral-100 hover:bg-black hover:text-white transition-all duration-300 text-black shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => onSelectProject(activeProject)}
            className="px-6 py-2.5 rounded-full bg-black text-white font-lay text-xs uppercase tracking-widest hover:bg-neutral-800 transition-all duration-300 cursor-pointer shadow-md flex items-center gap-2"
          >
            <span>View Case</span>
          </button>

          <button
            onClick={handleNext}
            aria-label="Next Slide"
            className="p-3 rounded-full bg-neutral-100 hover:bg-black hover:text-white transition-all duration-300 text-black shadow-sm cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Counter (001, 002, 003...) */}
      <div className="relative z-20 pb-6 text-center pointer-events-none">
        <span className="font-teodor text-sm tracking-widest text-black/80 font-medium">
          {String(currentIndex + 1).padStart(3, '0')}
        </span>
      </div>
    </div>
  );
}
