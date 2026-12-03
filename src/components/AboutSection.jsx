import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ABOUT_STATEMENT = "I'm a product designer focused on creating intuitive digital experiences that solve real user problems. I've worked on brand identity and AR-based learning at IIT Delhi, and built Klay, a Chrome extension that helps designers organize inspiration and streamline research. I care about understanding people, improving usability, and turning complex ideas into simple, useful products. I enjoy bringing research, strategy, and visual design together to create thoughtful experiences that make a meaningful difference.";

const ABOUT_METRICS = [
  {
    value: "01",
    label: "Product Built"
  },
  {
    value: "01",
    label: "Patent / IP Filing"
  },
  {
    value: "02",
    label: "Design Qualifications"
  },
  {
    value: "03+",
    label: "Design Projects"
  }
];

function ScrollWord({ word, index, total, progress, isLight }) {
  const start = index / total;
  const end = Math.min(1, start + (1.6 / total));
  const opacity = useTransform(progress, [start, end], [isLight ? 0.22 : 0.2, 1]);

  return (
    <span className="relative inline-block mr-[0.28em] my-[0.05em]">
      <motion.span
        style={{ opacity }}
        className={`inline-block font-normal transition-colors duration-150 ${
          isLight ? 'text-[#191817]' : 'text-[#FFFFFF]'
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function AboutSection({ isLight }) {
  const containerRef = useRef(null);

  // Scroll tracking linked to the narrative block
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.35']
  });

  const words = ABOUT_STATEMENT.split(' ');

  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b transition-colors duration-300 scroll-mt-24"
      style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
    >
      <div className="max-w-5xl mx-auto w-full px-5 sm:px-8">
        {/* Section Header: 'About' on left, 'View Experience ->' on right */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <h2
            className={`text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight ${
              isLight ? 'text-[#191817]' : 'text-[#FFFFFF]'
            }`}
          >
            About
          </h2>
          <a
            href="#/about-experience"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '#/about-experience';
            }}
            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-roboto font-['Roboto',sans-serif] tracking-wider transition-colors duration-200 group cursor-pointer ${
              isLight
                ? 'text-[#6B6860] hover:text-[#191817]'
                : 'text-[#8C8A84] hover:text-[#FFFFFF]'
            }`}
          >
            View Experience
            <span
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </a>
        </div>

        {/* Scroll-scrubbed Interactive Narrative Paragraph */}
        <div ref={containerRef} className="max-w-3xl lg:max-w-4xl py-2">
          <p className="text-lg sm:text-xl lg:text-[22px] leading-[1.65] font-normal tracking-[-0.015em] select-none">
            {words.map((word, idx) => (
              <ScrollWord
                key={idx}
                word={word}
                index={idx}
                total={words.length}
                progress={scrollYProgress}
                isLight={isLight}
              />
            ))}
          </p>
        </div>

        {/* Stats Row 1:1 matching user reference image */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 pt-12 sm:pt-16">
          {ABOUT_METRICS.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <div
                className={`text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight mb-1.5 ${
                  isLight ? 'text-[#191817]' : 'text-[#FFFFFF]'
                }`}
              >
                {metric.value}
              </div>
              <div
                className={`text-xs sm:text-sm font-normal leading-snug ${
                  isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
                }`}
              >
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
