import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CharacterAvatar from './CharacterAvatar';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  PanDeliciousLogo,
  LittleMonsterLogo,
  DibiyaLogo,
  MrMedysineLogo
} from './BrandLogos';

const WORK_BRANDS = [
  {
    id: 'pan-delicious',
    name: 'Pan Delicious',
    icon: PanDeliciousLogo,
    iconClassName: 'h-14 sm:h-12 md:h-14 lg:h-[68px] w-auto max-w-full lg:max-w-[240px]'
  },
  {
    id: 'little-monster',
    name: 'Little Monster',
    icon: LittleMonsterLogo,
    iconClassName: 'h-14 sm:h-12 md:h-14 lg:h-16 w-auto max-w-full lg:max-w-[210px]'
  },
  {
    id: 'dibiya',
    name: 'Dibiya',
    icon: DibiyaLogo,
    iconClassName: 'h-12 sm:h-11 md:h-12 lg:h-16 w-auto max-w-full lg:max-w-[270px]'
  },
  {
    id: 'mr-medysine',
    name: 'Mr. Medysine',
    icon: MrMedysineLogo,
    iconClassName: 'h-12 sm:h-11 md:h-12 lg:h-16 w-auto max-w-full lg:max-w-[250px]'
  }
];

export default function Hero({ isLight }) {
  const { profile } = PORTFOLIO_DATA;
  const greetings = profile.greetings || ["Hej", "Hello", "Bonjour", "Hola", "नमस्ते", "Ciao"];

  const [currentGreeting, setCurrentGreeting] = useState(greetings[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [greetingIdx, setGreetingIdx] = useState(0);

  // Typewriter effect matching reference implementation
  useEffect(() => {
    const targetWord = greetings[greetingIdx];
    const targetChars = Array.from(targetWord);
    const currentChars = Array.from(currentGreeting);

    let timer;

    if (isDeleting) {
      if (currentChars.length > 0) {
        timer = setTimeout(() => {
          setCurrentGreeting(targetChars.slice(0, currentChars.length - 1).join(''));
        }, 50);
      } else {
        setIsDeleting(false);
        setGreetingIdx((prev) => (prev + 1) % greetings.length);
      }
    } else {
      if (currentChars.length < targetChars.length) {
        timer = setTimeout(() => {
          setCurrentGreeting(targetChars.slice(0, currentChars.length + 1).join(''));
        }, 90);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    }

    return () => clearTimeout(timer);
  }, [currentGreeting, isDeleting, greetingIdx, greetings]);

  return (
    <section
      id="hero"
      className="relative pt-36 sm:pt-44 pb-20 sm:pb-28 border-b transition-colors duration-300 scroll-mt-28"
      style={{
        borderColor: isLight ? '#E8E6DF' : '#242320'
      }}
    >
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8">
        {/* Main Grid: Headline Left (col-span-8), Character Right (col-span-4) matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12 sm:mb-16">
          {/* Left Column: Greeting + Headline */}
          <div className="lg:col-span-8 space-y-4">
            {/* Typewriter Greeting with Pulsing Amber Cursor */}
            <div className="h-8 flex items-center">
              <h1 className="text-2xl sm:text-[28px] font-normal tracking-tight flex items-center">
                <span className={isLight ? 'text-[#191817]' : 'text-[#D4D4D4]'}>
                  {currentGreeting}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="inline-block w-[2.5px] h-[24px] ml-1 bg-[#789440] rounded-full align-middle"
                  aria-hidden="true"
                />
              </h1>
            </div>

            {/* Main Headline updated per user specification */}
            <p
              style={{ fontSize: '36px', letterSpacing: '-0.025em' }}
              className={`font-display font-medium leading-[44px] max-w-3xl ${
                isLight ? 'text-[#191817]' : 'text-[#D4D4D4]'
              }`}
            >
              I'm a product designer turning{' '}
              <span className="underline underline-offset-4 decoration-[2.5px] decoration-[#8C8A84]">
                user insights
              </span>{' '}
              into{' '}
              <span className="underline underline-offset-4 decoration-[2.5px] decoration-[#8C8A84]">
                digital experiences
              </span>{' '}
              that improve usability, strengthen products, and create business value.
            </p>
          </div>

          {/* Right Column: Character Avatar */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center pt-2 lg:pt-0">
            <CharacterAvatar isLight={isLight} />
          </div>
        </div>

        {/* WORK FOR SECTION matching reference 1:1 - Generously sized, bold, clear in both light and dark mode */}
        <div id="hero-worked-with" className="pt-6 sm:pt-8">
          <div className="flex items-center justify-between mb-5">
            <h3
              className={`text-xs font-roboto font-['Roboto',sans-serif] uppercase tracking-widest ${
                isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'
              }`}
            >
              WORK FOR
            </h3>
          </div>

          <div className="grid grid-cols-[auto_auto] justify-start gap-x-10 gap-y-1 sm:flex sm:flex-nowrap sm:justify-between sm:gap-4 lg:grid lg:grid-cols-4 lg:gap-10 w-full items-center">
            {WORK_BRANDS.map((brand) => {
              const Icon = brand.icon;
              return (
                <div
                  key={brand.id}
                  id={`worked-with-${brand.id}`}
                  onClick={() => {
                    if (brand.id === 'pan-delicious') {
                      window.history.pushState(null, '', '/work/bounty');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }
                  }}
                  className="h-20 sm:h-24 flex items-center justify-start py-2 group relative cursor-pointer select-none"
                  tabIndex={0}
                  role="button"
                  aria-label={brand.name}
                >
                  <div className="relative flex items-center justify-start w-full h-full">
                    {/* Default / Resting state (monochrome neutral) */}
                    <div
                      className={`transition-all duration-300 ease-out group-hover:opacity-0 group-hover:scale-105 origin-left flex items-center justify-start ${
                        isLight ? 'text-[#383632]' : 'text-[#D4D2CA]'
                      }`}
                    >
                      <Icon
                        colored={false}
                        isLight={isLight}
                        className={`${brand.iconClassName} select-none transition-transform duration-300`}
                      />
                    </div>

                    {/* Hover state (vibrant authentic brand color) */}
                    <div className="absolute inset-0 flex items-center justify-start origin-left transition-all duration-300 ease-out opacity-0 group-hover:opacity-100 group-hover:scale-105 pointer-events-none">
                      <Icon
                        colored={true}
                        isLight={isLight}
                        className={`${brand.iconClassName} select-none transition-transform duration-300`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
