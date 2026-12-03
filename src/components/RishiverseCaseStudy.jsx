import React, { useEffect, useState } from 'react';
import LeverSwitch from './LeverSwitch';
import CharacterAvatar from './CharacterAvatar';
import { ArrowLeft, ArrowUpRight, Copy, Check, ExternalLink } from 'lucide-react';

export default function RishiverseCaseStudy({
  onBack,
  onNavigateSection,
  isLight = false,
  onToggleTheme
}) {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [copiedFigma, setCopiedFigma] = useState(false);

  // Figma Prototype URL
  const figmaUrl = "https://www.figma.com/design/rishiverse-lms-prototype";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyFigmaLink = () => {
    navigator.clipboard.writeText(figmaUrl);
    setCopiedFigma(true);
    setTimeout(() => setCopiedFigma(false), 2400);
  };

  const handleNav = (sec) => {
    if (onNavigateSection) {
      onNavigateSection(sec);
    } else if (onBack) {
      onBack();
    }
  };

  // Apple Human Centric Design System Tokens
  // Headings: Modern, confident, tight tracking
  // Secondary / Body / Captions: Roboto font
  const headingClass = isLight ? 'text-[#111111]' : 'text-[#FFFFFF]';
  const bodyRoboto = "font-['Roboto',sans-serif]";
  const borderClass = isLight ? 'border-[#E5E5E2]' : 'border-[#282724]';
  const eyebrowClass = `${bodyRoboto} text-xs font-semibold tracking-[0.15em] uppercase text-[#888888] dark:text-[#8E8D88] block mb-3`;
  const subtextColor = isLight ? 'text-[#555555]' : 'text-[#A1A1AA]';
  const monoSubheadClass = isLight ? 'text-[#777777]' : 'text-[#8E8D88]';

  return (
    <div
      className={`min-h-screen antialiased transition-colors duration-300 ${bodyRoboto} ${
        isLight
          ? 'bg-[#FAFAF7] text-[#111111] selection:bg-[#C7FF74] selection:text-[#1C5434]'
          : 'bg-[#141413] text-[#F3F2EE] selection:bg-[#789440]/30 selection:text-[#FFFFFF]'
      }`}
    >
      {/* ======================================================== */}
      {/* 1. TOP NAV matching PanDelicious 1:1                     */}
      {/* ======================================================== */}
      <header className="w-full max-w-[1240px] mx-auto px-4 min-[360px]:px-6 sm:px-10 lg:px-12 py-6 sm:py-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className={`text-[11px] sm:text-sm font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase transition-colors cursor-pointer text-left ${
            isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#FFFFFF] hover:text-[#818CF8]'
          }`}
        >
          <span className="sm:hidden whitespace-nowrap">MANISH JOSHI</span><span className="hidden sm:inline">MANISH CHANDRA JOSHI</span>
        </button>

        <nav className="flex items-center gap-3 sm:gap-8 shrink-0">
          <button
            onClick={() => handleNav('work')}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'
            }`}
          >
            WORK
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'
            }`}
          >
            ABOUT
          </button>

          {/* Light / Dark Mode Lever Switch */}
          {onToggleTheme && (
            <div className="flex items-center ml-0 sm:ml-2">
              <LeverSwitch isLight={isLight} onToggle={onToggleTheme} />
            </div>
          )}
        </nav>
      </header>

      {/* ======================================================== */}
      {/* 2. BACK BUTTON (← GO BACK) matching PanDelicious 1:1    */}
      {/* ======================================================== */}
      <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pt-2 pb-10">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider uppercase transition-colors group cursor-pointer ${
            isLight ? 'text-[#4338CA] hover:text-[#312E81]' : 'text-[#818CF8] hover:text-[#A5B4FC]'
          }`}
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>GO BACK</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* 3. HERO OVERVIEW (Apple Human-Centric Clarity)           */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-14">
        <div className="mb-10 max-w-4xl">
          <span className={eyebrowClass}>
            PRODUCT DESIGN CASE STUDY
          </span>
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 ${headingClass}`}>
            Rishiverse: ERP & LMS Redesign
          </h1>
          <p className={`${bodyRoboto} text-base sm:text-lg leading-relaxed font-normal max-w-3xl ${
            isLight ? 'text-[#37352F]' : 'text-[#D4D4D8]'
          }`}>
            Redesigning Rishiverse, Rishihood University's ERP platform, to transform a stressful 12-hour course bidding frenzy into a calm, transparent 2-click experience for 2,400+ students and 6 campus offices.
          </p>
        </div>

        {/* 4-Column Apple HIG Metadata Strip (All in Roboto font) */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t ${borderClass}`}>
          <div>
            <span className={`${bodyRoboto} text-xs uppercase tracking-wider block mb-1 font-medium ${monoSubheadClass}`}>
              CAMPUS
            </span>
            <p className={`${bodyRoboto} text-sm sm:text-[15px] font-medium ${headingClass}`}>
              Rishihood University
            </p>
            <p className={`${bodyRoboto} text-xs mt-0.5 ${subtextColor}`}>
              Rishiverse · Anandam LMS
            </p>
          </div>

          <div>
            <span className={`${bodyRoboto} text-xs uppercase tracking-wider block mb-1 font-medium ${monoSubheadClass}`}>
              ROLE
            </span>
            <p className={`${bodyRoboto} text-sm sm:text-[15px] font-medium ${headingClass}`}>
              UI/UX Design
            </p>
            <p className={`${bodyRoboto} text-xs mt-0.5 ${subtextColor}`}>
              Product & Interaction Design
            </p>
          </div>

          <div>
            <span className={`${bodyRoboto} text-xs uppercase tracking-wider block mb-1 font-medium ${monoSubheadClass}`}>
              PLATFORM
            </span>
            <p className={`${bodyRoboto} text-sm sm:text-[15px] font-medium ${headingClass}`}>
              Web SaaS
            </p>
            <p className={`${bodyRoboto} text-xs mt-0.5 ${subtextColor}`}>
              Desktop-first · Role-based LMS
            </p>
          </div>

          <div>
            <span className={`${bodyRoboto} text-xs uppercase tracking-wider block mb-1 font-medium ${monoSubheadClass}`}>
              PROJECT SCOPE
            </span>
            <p className={`${bodyRoboto} text-sm sm:text-[15px] font-medium ${headingClass}`}>
              6 Weeks · Q1 2025
            </p>
            <p className={`${bodyRoboto} text-xs mt-0.5 ${subtextColor}`}>
              Academic workflows & course bidding
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. BOARD 1: HERO COVER (1.jpg)                          */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#0A0A0A]`}>
          <img
            src="/rishihood/1.jpg"
            alt="Redesigning Rishiverse platform LMS of Rishihood College"
            className="w-full h-auto block object-cover"
            loading="eager"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. THE CHALLENGE (Apple Human Centric - Crisp & Focused) */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="max-w-3xl mb-10">
          <span className={eyebrowClass}>
            01 · THE PROBLEM
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4 ${headingClass}`}>
            2,400 students. 12 hours. No room for error.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            Every student at Rishihood takes mandatory Anandam experiential courses alongside their degree. With limited seats and a 12-hour, first-come-first-served bidding window, students need to make quick, informed decisions. Unclear seat availability, competing course preferences, and complex allocation workflows make the experience stressful for students and difficult to manage for administrators.
          </p>
        </div>

        {/* 3 Core System Vulnerabilities - Editorial Typographic Grid (No generic AI cards) */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-8 mt-4 border-t ${borderClass}`}>
          <div className="space-y-2.5">
            <span className={`${bodyRoboto} text-xs font-semibold tracking-wider uppercase text-[#888888] dark:text-[#8E8D88] block`}>
              01 · SYSTEM RELIABILITY
            </span>
            <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${headingClass}`}>
              Peak-Time Bottlenecks
            </h3>
            <p className={`${bodyRoboto} text-sm sm:text-[14.5px] leading-relaxed ${subtextColor}`}>
              High traffic during the bidding window can make it difficult for students to access the platform, check seat availability, and complete course selection smoothly.
            </p>
          </div>

          <div className="space-y-2.5">
            <span className={`${bodyRoboto} text-xs font-semibold tracking-wider uppercase text-[#888888] dark:text-[#8E8D88] block`}>
              02 · COURSE ELIGIBILITY
            </span>
            <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${headingClass}`}>
              Hidden Constraints
            </h3>
            <p className={`${bodyRoboto} text-sm sm:text-[14.5px] leading-relaxed ${subtextColor}`}>
              Timetable clashes, prerequisites, and limited seat availability can complicate course selection when relevant information isn't visible upfront.
            </p>
          </div>

          <div className="space-y-2.5">
            <span className={`${bodyRoboto} text-xs font-semibold tracking-wider uppercase text-[#888888] dark:text-[#8E8D88] block`}>
              03 · ADMINISTRATIVE EFFORT
            </span>
            <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${headingClass}`}>
              Manual Allocation Work
            </h3>
            <p className={`${bodyRoboto} text-sm sm:text-[14.5px] leading-relaxed ${subtextColor}`}>
              Administrators need a clear, consolidated view of course demand, seat availability, and allocation status to resolve conflicts and manage requests efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. LIVE VIDEO DEMONSTRATION (REPLACES 2.jpg DIRECTLY)     */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            02 · LIVE PRODUCT IN MOTION
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            Sub-second seat updates and zero page reloads.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            Live interaction recorded directly from the student LMS console: instant search filtering, real-time seat availability countdowns, and single-click course commitment.
          </p>
        </div>

        {/* Apple Safari / macOS Desktop Window Mockup Frame */}
        <div className={`w-full rounded-2xl sm:rounded-3xl overflow-hidden border shadow-2xl ${borderClass} bg-[#0A0A0A]`}>
          {/* macOS Browser Header */}
          <div className="w-full px-4 py-3 bg-[#1C1C1E] border-b border-[#2C2C2E] flex items-center justify-between">
            {/* macOS Window Controls */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block shadow-sm" />
            </div>

            {/* Browser Address Bar */}
            <div className="hidden sm:flex items-center gap-2 px-4 py-1 rounded-lg bg-[#000000]/50 border border-[#3A3A3C] text-xs font-mono text-[#D1D1D6] max-w-md w-full justify-center">
              <svg className="w-3.5 h-3.5 text-[#30D158]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
              </svg>
              <span>rishiverse.rishihood.edu.in/portal/anandam-bidding</span>
            </div>

            {/* Live Indicator */}
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE LMS DEMO</span>
            </div>
          </div>

          {/* Video Player */}
          <div className="relative w-full bg-black flex items-center justify-center">
            <video
              controls
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-auto block object-cover max-h-[780px]"
            >
              <source src="/rishihood/rv.mp4" type="video/mp4" />
              <source src="/videos/rv.mp4" type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
          </div>
        </div>

        {/* 3 Human-Centric Feature Highlights (Editorial Typographic Grid) */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 mt-6 border-t ${borderClass}`}>
          <div className="space-y-1.5">
            <span className={`${bodyRoboto} text-[11px] font-semibold tracking-wider uppercase text-[#888888] dark:text-[#8E8D88] block`}>
              REAL-TIME SYNC
            </span>
            <h4 className={`${bodyRoboto} text-base font-bold tracking-tight ${headingClass}`}>
              Sub-Second Seat Velocity
            </h4>
            <p className={`${bodyRoboto} text-sm leading-relaxed ${subtextColor}`}>
              WebSockets push updated seat counts directly to candidate screens, eliminating the need to refresh.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className={`${bodyRoboto} text-[11px] font-semibold tracking-wider uppercase text-[#888888] dark:text-[#8E8D88] block`}>
              SCHEDULE SAFETY
            </span>
            <h4 className={`${bodyRoboto} text-base font-bold tracking-tight ${headingClass}`}>
              Timetable Conflict Guard
            </h4>
            <p className={`${bodyRoboto} text-sm leading-relaxed ${subtextColor}`}>
              Courses that overlap with existing class schedules are automatically flagged with clear visual warnings.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className={`${bodyRoboto} text-[11px] font-semibold tracking-wider uppercase text-[#888888] dark:text-[#8E8D88] block`}>
              DECISION INTEGRITY
            </span>
            <h4 className={`${bodyRoboto} text-base font-bold tracking-tight ${headingClass}`}>
              Two-Click Commitment
            </h4>
            <p className={`${bodyRoboto} text-sm leading-relaxed ${subtextColor}`}>
              A 45-second reservation lock lets students review studio details without panic or accidental misclicks.
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. BOARD 3: CONTEXT, GOALS & SIX ROLES UNIFIED (3.jpg)   */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            03 · MULTI-ROLE ARCHITECTURE
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            Unifying six campus roles into one clear platform.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            Connecting Students, Faculty, Academic Affairs (OAA), Deans, Hostel Wardens, and Leadership under a single design system eliminated duplicate spreadsheets and administrative friction.
          </p>
        </div>

        <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#FFFFFF]`}>
          <img
            src="/rishihood/3.jpg"
            alt="Context, Goal, and Outcomes: Unified Six Roles, Calmer Bidding, Stronger Identity, Ready to build"
            className="w-full h-auto block object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. BOARD 4: THE BIDDING ENGINE AT A GLANCE (4.jpg)       */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            04 · REAL-TIME TELEMETRY
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            Live status, enrolment rates, and seat counts at a glance.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            An executive console for academic coordinators to monitor course capacity in real time, adjust cohort limits dynamically, and resolve bottlenecks instantly.
          </p>
        </div>

        <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#0A0A0A]`}>
          <img
            src="/rishihood/4.jpg"
            alt="The Whole Bidding Window, at a Glance - Live status, enrolment rates and seat counts"
            className="w-full h-auto block object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 9. BOARDS 5 & 6: MODULAR COMPONENTS & ERGONOMICS         */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            05 · MODULAR ERGONOMICS
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            Course cards, weekly timetables, and midnight dark mode.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            Course selection often extends into late night hours. High-contrast dark theme ergonomics reduce visual fatigue while keeping action buttons and status badges immediately clear.
          </p>
        </div>

        <div className="space-y-8">
          <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#0A0A0A]`}>
            <img
              src="/rishihood/5.jpg"
              alt="Intuitive Components and Widgets - Progress indicators, status labels, course cards, calendar timetable"
              className="w-full h-auto block object-cover"
              loading="lazy"
            />
          </div>

          <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#0A0A0A]`}>
            <img
              src="/rishihood/6.jpg"
              alt="Effortless Bidding and Dark Theme Ergonomics"
              className="w-full h-auto block object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 10. BOARDS 8 & 9: WIREFRAMES TO HIGH-FI SYSTEM           */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            06 · ARCHITECTURE & FLOWS
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            From structural student journeys to a cohesive UI system.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            Low-fidelity wireframes mapped out complex permissions across hostel room booking, course catalogues, and grading rosters before translating into polished production interfaces.
          </p>
        </div>

        <div className="space-y-8">
          <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#FFFFFF]`}>
            <img
              src="/rishihood/8.jpg"
              alt="Wireframes for learning workflows and hostel management"
              className="w-full h-auto block object-cover"
              loading="lazy"
            />
          </div>

          <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#FFFFFF]`}>
            <img
              src="/rishihood/9.jpg"
              alt="High-fidelity cohesive visual system"
              className="w-full h-auto block object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 11. BOARD 10: DESIGN SYSTEM & FOUNDATIONS (10.jpg)       */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            07 · DESIGN SYSTEM
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            Typography tokens, Rishihood Crimson palette, and Material icons.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            A scalable design token architecture rooted in Rishihood Crimson (#B20E38), clean neutral surfaces, structured radius scales, and Google Material Design iconography.
          </p>
        </div>

        <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#FDF8F5]`}>
          <img
            src="/rishihood/10.jpg"
            alt="Typography, Colour Palette, Button System, Containers, Iconography"
            className="w-full h-auto block object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 12. BOARD 7: MEASURABLE OUTCOMES & IMPACT (7.jpg)        */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl mb-8">
          <span className={eyebrowClass}>
            08 · MEASURABLE OUTCOMES
          </span>
          <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 ${headingClass}`}>
            A clearer, more reliable course-bidding experience.
          </h2>
          <p className={`${bodyRoboto} text-base sm:text-[17px] leading-relaxed font-normal ${
            isLight ? 'text-[#333333]' : 'text-[#D4D4D8]'
          }`}>
            The redesign focused on improving seat visibility, reducing course-selection friction, and giving administrators a clearer view of allocation status.
          </p>
        </div>

        {/* 4 Quantitative Metrics - Clean Editorial Typographic Grid */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 mb-12 border-y ${borderClass}`}>
          <div className="space-y-1">
            <span className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight block ${headingClass}`}>
              6
            </span>
            <span className={`${bodyRoboto} text-[11px] font-semibold uppercase tracking-wider block text-[#888888] dark:text-[#8E8D88]`}>
              CORE USER ROLES
            </span>
            <p className={`${bodyRoboto} text-xs sm:text-[13px] mt-1 leading-relaxed ${subtextColor}`}>
              A unified experience for students, faculty, and academic administrators.
            </p>
          </div>

          <div className="space-y-1">
            <span className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight block ${headingClass}`}>
              2-CLICK
            </span>
            <span className={`${bodyRoboto} text-[11px] font-semibold uppercase tracking-wider block text-[#888888] dark:text-[#8E8D88]`}>
              COURSE SELECTION
            </span>
            <p className={`${bodyRoboto} text-xs sm:text-[13px] mt-1 leading-relaxed ${subtextColor}`}>
              A focused flow to review course details and confirm a selection.
            </p>
          </div>

          <div className="space-y-1">
            <span className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight block ${headingClass}`}>
              LIVE
            </span>
            <span className={`${bodyRoboto} text-[11px] font-semibold uppercase tracking-wider block text-[#888888] dark:text-[#8E8D88]`}>
              SEAT VISIBILITY
            </span>
            <p className={`${bodyRoboto} text-xs sm:text-[13px] mt-1 leading-relaxed ${subtextColor}`}>
              Clearer seat availability to support more informed decisions.
            </p>
          </div>

          <div className="space-y-1">
            <span className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight block ${headingClass}`}>
              ROLE-BASED
            </span>
            <span className={`${bodyRoboto} text-[11px] font-semibold uppercase tracking-wider block text-[#888888] dark:text-[#8E8D88]`}>
              DASHBOARD EXPERIENCE
            </span>
            <p className={`${bodyRoboto} text-xs sm:text-[13px] mt-1 leading-relaxed ${subtextColor}`}>
              Purpose-built views for different academic responsibilities.
            </p>
          </div>
        </div>

        <div className={`w-full rounded-3xl overflow-hidden border ${borderClass} bg-[#F6EFE7]`}>
          <img
            src="/rishihood/7.jpg"
            alt="The results: Flow, Efficiency, Positioning"
            className="w-full h-auto block object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 13. FIGMA PROTOTYPE LINK (SIMPLE FIGMA LOGO ONLY)       */}
      {/* ======================================================== */}
      <section id="figma-prototype" className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 py-12 flex items-center justify-center">
        <a
          href={figmaUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Open in Figma"
          className="group inline-flex items-center justify-center p-3 rounded-2xl hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer"
        >
          <svg
            className="w-7 h-10 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 38 57"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
            <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
            <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
            <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
            <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
          </svg>
        </a>
      </section>

      {/* ======================================================== */}
      {/* 14. NEXT PROJECT / PREVIOUS PROJECT matching PanDelicious*/}
      {/* ======================================================== */}
      <section className={`w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 py-14 border-t ${borderClass}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div
            onClick={() => {
              window.history.pushState(null, '', '/work/bounty');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="cursor-pointer group text-left"
          >
            <span className={`${bodyRoboto} text-xs uppercase tracking-wider block mb-1 font-medium ${monoSubheadClass}`}>
              ← PREVIOUS PROJECT / BRANDING & SPATIAL
            </span>
            <h4 className={`text-lg font-bold transition-colors ${
              isLight ? 'text-[#111111] group-hover:text-[#4F46E5]' : 'text-[#FFFFFF] group-hover:text-[#818CF8]'
            }`}>
              PAN DELICIOUS: ARTISANAL CAFE IDENTITY
            </h4>
          </div>

          <div
            onClick={() => {
              window.history.pushState(null, '', '/work/hm');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="cursor-pointer group md:text-right"
          >
            <span className={`${bodyRoboto} text-xs uppercase tracking-wider block mb-1 font-medium ${monoSubheadClass}`}>
              NEXT PROJECT / E-COMMERCE UX · 2026
            </span>
            <h4 className={`text-lg font-bold transition-colors ${
              isLight ? 'text-[#111111] group-hover:text-[#4F46E5]' : 'text-[#FFFFFF] group-hover:text-[#818CF8]'
            }`}>
              H&M: MOBILE CHECKOUT REDESIGN →
            </h4>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 15. FOOTER matching PanDelicious 1:1                     */}
      {/* ======================================================== */}
      <footer className={`w-full py-12 transition-colors ${borderClass}`}>
        <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-3 items-center gap-6 sm:gap-8">
          {/* Left: Copyright in purple/indigo */}
          <div className="text-xs font-mono font-medium tracking-[0.08em] text-[#4F46E5] dark:text-[#818CF8] uppercase text-center md:text-left justify-self-center md:justify-self-start">
            MANISH • ALL RIGHTS RESERVED 2026
          </div>

          {/* Center: Character Avatar SVG with eye tracking */}
          <div className="justify-self-center flex items-center justify-center">
            <div className="relative group select-none flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95">
              <CharacterAvatar
                isLight={isLight}
                hideStatus={true}
                className="w-16 h-20 sm:w-20 sm:h-24"
              />
            </div>
          </div>

          {/* Right: Social Links */}
          <div className={`justify-self-center md:justify-self-end flex items-center gap-6 sm:gap-8 text-xs font-medium tracking-wider uppercase ${isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'}`}>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
            >
              X
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
            >
              INSTAGRAM
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button matching PanDelicious 1:1 */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 w-11 h-11 rounded-full shadow-lg border flex items-center justify-center transition-all z-40 cursor-pointer text-base hover:scale-105 active:scale-95 ${
            isLight
              ? 'bg-white border-neutral-100 text-[#4F46E5] hover:bg-neutral-50 shadow-[0_4px_20px_rgba(79,70,229,0.12)]'
              : 'bg-[#18181B] border-[#27272A] text-[#818CF8] hover:bg-[#202024] shadow-[0_4px_20px_rgba(0,0,0,0.5)]'
          }`}
          aria-label="Scroll to top"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        </button>
      )}
    </div>
  );
}
