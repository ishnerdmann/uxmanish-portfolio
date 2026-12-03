import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../utils/audioSystem';

export default function WorkSection({ isLight, onSelectProject }) {
  const containerRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  // Stacked scroll animation only on large screens; phones/tablets get a simple list (no empty gaps)
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setIsDesktop(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // Track vertical scroll progress directly through the pinned section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Dynamically update active project counter (01 / 04 -> 04 / 04) based on scroll
  // Featured High-Impact Project Cards matching minimal designer aesthetic
  const showcaseProjects = [
    {
      id: 'pan-delicious',
      title: 'Pan Delicious',
      category: 'Branding & Spatial',
      year: '2024',
      description:
        'Brand identity, packaging, and spatial store design for an artisanal bakery cafe.',
      image: '/projects/pan_intro.jpg'
    },
    {
      id: 'hm-checkout',
      title: 'H&M Checkout',
      category: 'Product Design',
      year: '2024',
      description:
        'Designing a frictionless and trusted checkout experience with Slussen-Mono design system.',
      image: '/hm-card-cover.jpg'
    },
    {
      id: 'slatesy',
      title: 'Slatesy HRMS',
      category: 'Product Design',
      year: '2024',
      description:
        'Rebrand and full UI redesign of an all-in-one HR portal for Kindnesses System Inc.',
      image: '/slatesy/images/card-preview.jpg'
    },
    {
      id: 'rishihood',
      title: 'Rishiverse LMS',
      category: 'Product Design',
      year: '2025',
      description:
        'Role-based ERP & course bidding platform redesign for Rishihood University.',
      image: '/rishihood/card_preview.jpg'
    }
  ];

  // Live project counter (01 / 05 …) based on scroll
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let idx = 0;
    for (let i = 1; i < showcaseProjects.length; i++) {
      if (latest >= at(i) - T / 2) idx = i;
    }
    setActiveProjectIndex(idx);
  });

  const categories = [
    'All',
    'Branding & Spatial',
    'Product Design',
    'Packaging Design'
  ];

  // =============================================================
  // PROFESSIONAL FLOW & SCROLL PHYSICS:
  //
  // 1. GENEROUS DWELL TIME:
  //    Each card remains completely flat, upright, and readable for a substantial
  //    portion of its scroll track before any exit starts.
  //
  // 2. SMOOTH EASE-IN EXIT TILT:
  //    The outgoing card eases into its backward tilt (0 -> 8 -> 26 -> 50deg),
  //    softly scaling down (1.0 -> 0.98 -> 0.88 -> 0.78) and lifting away into the
  //    distance with a soft opacity dissolve.
  //
  // 3. SMOOTH EASE-OUT ENTRY:
  //    The incoming card glides up from below (900px -> 360px -> 70px -> 0px)
  //    in a completely UPRIGHT position (rotateX: 0deg, scale: 1.0) and softly
  //    cushions into place.
  // =============================================================

  // Generic stacked-card timeline for any number of cards.
  // Each card: glides up upright -> stays pinned & readable -> eases into a backward tilt and exits.
  const CARD_COUNT = showcaseProjects.length;
  const T = 0.42 / (CARD_COUNT - 1 || 1) ; // transition length between two cards
  const P = (1 - (CARD_COUNT - 1) * T) / CARD_COUNT; // pinned (readable) length per card
  const at = (i) => i * (P + T); // moment card i is fully in place

  const cardKeyframes = (i) => {
    const isFirst = i === 0;
    const isLast = i === CARD_COUNT - 1;
    const inStart = at(i) - T;
    const inEnd = at(i);
    const outStart = inEnd + P;
    const outEnd = outStart + T;
    const k = (a, b, f) => a + (b - a) * f;
    const yIn = isFirst ? [] : [[inStart, 900], [k(inStart, inEnd, 4 / 13), 360], [k(inStart, inEnd, 9 / 13), 70]];
    const yOut = isLast ? [] : [[outStart, 0], [k(outStart, outEnd, 3 / 13), -15], [k(outStart, outEnd, 8 / 13), -60], [outEnd, -130]];
    const y = [[0, isFirst ? 0 : 900], ...yIn, [Math.max(inEnd, 0), 0], ...yOut, [1, isLast ? 0 : -130]];
    const tiltOut = isLast ? [] : [[outStart, 1, 0], [k(outStart, outEnd, 3 / 13), 0.98, 8], [k(outStart, outEnd, 8 / 13), 0.88, 26], [outEnd, 0.78, 50]];
    const tilt = [[0, 1, 0], [Math.max(inEnd, 0), 1, 0], ...tiltOut, [1, isLast ? 1 : 0.78, isLast ? 0 : 50]];
    const opIn = isFirst ? [[0, 1]] : [[0, 0], [inStart, 0], [k(inStart, inEnd, 3 / 13), 1]];
    const opOut = isLast ? [] : [[outStart, 1], [k(outStart, outEnd, 5 / 13), 0.95], [outEnd, 0]];
    const op = [...opIn, ...opOut, [1, isLast ? 1 : 0]];
    const clean = (rows) => {
      const out = [];
      rows.forEach((r) => {
        const x = Math.min(1, Math.max(0, r[0]));
        if (out.length && x <= out[out.length - 1][0]) return;
        out.push([x, ...r.slice(1)]);
      });
      return out;
    };
    return { y: clean(y), tilt: clean(tilt), op: clean(op) };
  };

  const frames = showcaseProjects.map((_, i) => cardKeyframes(i));
  const cardTransforms = [];
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    /* eslint-disable react-hooks/rules-of-hooks */
    cardTransforms.push({
      y: useTransform(scrollYProgress, f.y.map((r) => r[0]), f.y.map((r) => r[1])),
      scale: useTransform(scrollYProgress, f.tilt.map((r) => r[0]), f.tilt.map((r) => r[1])),
      rotateX: useTransform(scrollYProgress, f.tilt.map((r) => r[0]), f.tilt.map((r) => r[2])),
      opacity: useTransform(scrollYProgress, f.op.map((r) => r[0]), f.op.map((r) => r[1])),
      zIndex: (i + 1) * 10
    });
  }

  return (
    <section
      id="work"
      className="relative border-b transition-colors duration-300 scroll-mt-20 sm:scroll-mt-24"
      style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
    >
      {/* ======================================================== */}
      {/* TALL SCROLL CONTAINER (480vh for relaxed, professional flow) */}
      {/* ======================================================== */}
      <div ref={containerRef} className="relative w-full" style={{ height: isDesktop ? `${120 * showcaseProjects.length}vh` : 'auto' }}>
        {/* Sticky Stage Viewport: Locks in place during scroll progression */}
        <div className={isDesktop ? "sticky top-16 sm:top-20 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] flex flex-col overflow-hidden px-4 sm:px-6 lg:px-10 pt-7 sm:pt-9 lg:pt-11 pb-4 sm:pb-6" : "relative flex flex-col px-4 sm:px-6 pt-10 sm:pt-12 pb-12 sm:pb-14"}>
          
          {/* ======================================================== */}
          {/* REFINED EDITORIAL CONTROL BAR (Pixel-aligned, no border) */}
          {/* ======================================================== */}
          <div className="max-w-6xl xl:max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 shrink-0 z-30">
            {/* Left: Clean Heading & Subtitle + Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-baseline gap-2.5">
                <h2
                  className={`text-2xl sm:text-3xl font-medium tracking-tight ${
                    isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
                  }`}
                >
                  Work
                </h2>
                <span className="text-xs font-roboto font-['Roboto',sans-serif] uppercase tracking-widest text-[#8C8A84]">
                  / Selected
                </span>
              </div>

              {/* Category Filter Pills — Sans-serif, balanced padding, senior editorial feel */}
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      soundEngine.playPop();
                      setActiveCategory(cat);
                    }}
                    className={`px-3.5 py-1 rounded-full text-[12px] sm:text-[13px] font-roboto font-['Roboto',sans-serif] transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-[#789440] text-white font-semibold shadow-sm'
                        : isLight
                        ? 'bg-[#FFFFFF] border border-[#E8E6DF] text-[#6B6860] hover:text-[#191817]'
                        : 'bg-white/[0.04] border border-white/10 text-[#9E9C94] hover:text-[#FFFFFF] hover:border-white/25'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Live Project Index & Progress Line */}
            <div className={`${isDesktop ? 'flex' : 'hidden'} items-center gap-3 shrink-0`}>
              <div className="flex items-center gap-2.5 font-roboto font-['Roboto',sans-serif]">
                <span
                  className={`text-xs tracking-wider font-semibold ${
                    isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
                  }`}
                >
                  0{activeProjectIndex + 1}
                </span>
                <span className="text-xs text-[#7A7870]">/ {String(showcaseProjects.length).padStart(2, '0')}</span>
                <div className="w-16 sm:w-20 h-1 rounded-full bg-neutral-200 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
                    className="w-full h-full bg-[#789440]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 3D STAGE CONTAINER (Golden 32px top gap, pixel-aligned)  */}
          {/* ======================================================== */}
          <div
            className={isDesktop ? "relative flex-1 w-full max-w-6xl xl:max-w-7xl mx-auto pt-2 pb-2" : "relative w-full max-w-3xl mx-auto flex flex-col gap-5 sm:gap-6 pt-6"}
            style={isDesktop ? {
              perspective: '1200px',
              perspectiveOrigin: '50% 50%'
            } : undefined}
          >
            {showcaseProjects.map((project, index) => {
              const transform = cardTransforms[index];
              const isMatch = activeCategory === 'All' || project.category === activeCategory;

              return (
                <motion.div
                  key={project.id}
                  style={!isDesktop ? { opacity: isMatch ? 1 : 0.35 } : {
                    y: transform.y,
                    scale: transform.scale,
                    rotateX: transform.rotateX,
                    opacity: isMatch ? transform.opacity : 0.2,
                    zIndex: transform.zIndex,
                    transformOrigin: '50% 100%',
                    transformPerspective: 1200
                  }}
                  onClick={() => {
                    soundEngine.playPop();
                    if (project.id === 'pan-delicious') {
                      window.history.pushState(null, '', '/work/bounty');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    } else if (project.id === 'hm-checkout' || project.id === 'hm') {
                      window.history.pushState(null, '', '/work/hm');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    } else if (project.id === 'slatesy') {
                      window.history.pushState(null, '', '/work/slatesy');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    } else if (project.id === 'rishihood' || project.id === 'rishiverse') {
                      window.history.pushState(null, '', '/work/rishiverse');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    } else {
                      const fullProj =
                        PORTFOLIO_DATA?.projects?.find((p) => p.id === project.id) || project;
                      onSelectProject(fullProj);
                    }
                  }}
                  className={`${isDesktop ? 'absolute top-6 sm:top-8 inset-x-0' : 'relative'} mx-auto w-full rounded-2xl overflow-hidden border cursor-pointer select-none group transition-shadow duration-300 bg-[#0A0A0A] ${
                    isLight
                      ? 'border-[#D9D6CC] shadow-[0_20px_50px_rgba(0,0,0,0.16)] hover:shadow-[0_28px_70px_rgba(0,0,0,0.22)]'
                      : 'border-white/10 shadow-[0_28px_70px_rgba(0,0,0,0.92)] hover:shadow-[0_36px_90px_rgba(0,0,0,1)]'
                  }`}
                >
                  {/* Top Specular Sheen line */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-20 pointer-events-none" />

                  {/* 1. TOP: Cinematic Preview Image */}
                  <div className="relative w-full aspect-[2400/940] lg:aspect-auto lg:h-[390px] overflow-hidden bg-black shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Subtle Elegant Depth Tint */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

                    {/* Top Pill Badges */}
                    <div className="absolute top-3.5 left-4 sm:top-4 sm:left-5 flex items-center gap-2 z-10 font-roboto font-['Roboto',sans-serif]">
                      <span className="px-3.5 py-1 rounded-full text-[11px] font-medium uppercase bg-black/85 backdrop-blur-md text-[#FFFFFF] border border-white/20 tracking-wider">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] text-[#8EA84E] bg-black/85 backdrop-blur-md border border-white/15">
                        {project.year}
                      </span>
                    </div>

                    {/* Floating Expand Arrow in Preview corner */}
                    <div className="absolute top-3.5 right-4 sm:top-4 sm:right-5 z-10">
                      <div className="w-8 h-8 rounded-full bg-black/75 backdrop-blur-md text-white border border-white/20 flex items-center justify-center group-hover:bg-[#789440] group-hover:text-white group-hover:border-[#789440] transition-all shrink-0">
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                  </div>

                  {/* 2. BOTTOM: Minimal Clean Designer Panel */}
                  <div className="w-full px-6 py-4 sm:px-8 sm:py-5 bg-[#0A0A0A] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 font-roboto font-['Roboto',sans-serif]">
                    {/* Left: Index & Title */}
                    <div className="flex items-center gap-3.5 shrink-0">
                      <span className="text-xs text-[#789440] tracking-wider">
                        0{index + 1}
                      </span>
                      <span className="text-white/20 text-xs">•</span>
                      <h3 className="whitespace-nowrap text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-white group-hover:text-[#8EA84E] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    {/* Right: Crisp 1-line human summary & sleek link */}
                    <div className="flex items-center gap-5 sm:gap-8 justify-between sm:justify-end min-w-0">
                      <p className="text-xs sm:text-[13px] text-white/55 leading-normal max-w-sm line-clamp-1 sm:line-clamp-2">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-1 text-xs font-medium text-[#789440] group-hover:text-white transition-colors shrink-0">
                        <span>View</span>
                        <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
