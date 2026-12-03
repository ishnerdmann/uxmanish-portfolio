import React from 'react';
import CreativePlayground from './CreativePlayground';

export default function AISection({ isLight }) {
  return (
    <section
      id="process"
      className="relative py-16 sm:py-24 border-b transition-colors duration-300 scroll-mt-20 sm:scroll-mt-24"
      style={{ borderColor: isLight ? '#E8E6DF' : '#232326' }}
    >
      <span id="ai-stuff" className="absolute -top-24 opacity-0 pointer-events-none" />
      <div className="max-w-6xl xl:max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Brand Process Header */}
        <div
          className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b pb-4"
          style={{ borderColor: isLight ? '#E8E6DF' : '#232326' }}
        >
          <div>
            <p
              className="text-[11px] font-roboto font-['Roboto',sans-serif] tracking-widest uppercase font-semibold"
              style={{ color: isLight ? '#2B6E3F' : '#3B82F6' }}
            >
              BRAND PROCESS MOTION FILM
            </p>
            <h2
              className={`text-2xl sm:text-3xl font-normal tracking-tight mt-1 ${
                isLight ? 'text-[#141413]' : 'text-[#F5F5F7]'
              }`}
            >
              MINDscape · Identity & System Craft
            </h2>
            <p
              className={`text-xs sm:text-sm mt-1 max-w-xl font-light ${
                isLight ? 'text-[#737068]' : 'text-[#8E8E93]'
              }`}
            >
              A continuous motion-design film showcasing the brand process: early sketches, mascot exploration, logotype construction, clear-space geometry, lockups, and application.
            </p>
          </div>

          <p className="text-xs font-roboto font-['Roboto',sans-serif] text-[#8E8E93] self-start sm:self-auto">
            Manish Chandra Joshi · Brand Identity
          </p>
        </div>

        {/* The Continuous Cinematic Process Film */}
        <CreativePlayground isLight={isLight} />
      </div>
    </section>
  );
}
