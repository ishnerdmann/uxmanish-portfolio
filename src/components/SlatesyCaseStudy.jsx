import React, { useEffect, useRef, useState } from 'react';
import CharacterAvatar from './CharacterAvatar';
import LeverSwitch from './LeverSwitch';
import { ArrowLeft } from 'lucide-react';

/*
 * Slatesy HRMS case study.
 * The story page lives in /public/slatesy (case.html, case.css, case.js, images/).
 * It is mounted inside a shadow root so its own styles never clash with the
 * portfolio's Tailwind styles, while the portfolio header and footer wrap it.
 * The portfolio lever switch sets light or dark for the header, footer and case study.
 */

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Lexend:wght@300..800&family=Anton&family=Inter:wght@400..800&display=swap';

export default function SlatesyCaseStudy({ onBack, onNavigateSection, isLight = false, onToggleTheme }) {
  const hostRef = useRef(null);
  const htmlRef = useRef(null);
  const lightRef = useRef(isLight);
  lightRef.current = isLight;
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!document.getElementById('slatesy-fonts')) {
      const link = document.createElement('link');
      link.id = 'slatesy-fonts';
      link.rel = 'stylesheet';
      link.href = FONT_HREF;
      document.head.appendChild(link);
    }

    let cancelled = false;
    const winListeners = [];
    const docListeners = [];
    const host = hostRef.current;

    (async () => {
      try {
        const [css, html, js] = await Promise.all(
          ['case.css', 'case.html', 'case.js'].map((f) =>
            fetch(`/slatesy/${f}`).then((r) => {
              if (!r.ok) throw new Error(f);
              return r.text();
            })
          )
        );
        if (cancelled || !host) return;

        const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
        root.innerHTML = `<style>${css}</style><div class="sl-html" data-theme="${lightRef.current ? 'light' : 'dark'}"><div class="sl-body">${html}</div></div>`;
        const htmlEl = root.querySelector('.sl-html');
        htmlRef.current = htmlEl;

        // In-page anchors (#day, #film …) scroll inside the case study.
        root.addEventListener('click', (e) => {
          const a = e.target.closest && e.target.closest('a[href^="#"]');
          if (!a) return;
          const target = root.querySelector(a.getAttribute('href'));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });

        const winAdd = (type, fn, opts) => {
          window.addEventListener(type, fn, opts);
          winListeners.push([type, fn, opts]);
        };
        const docAdd = (type, fn, opts) => {
          document.addEventListener(type, fn, opts);
          docListeners.push([type, fn, opts]);
        };

        // eslint-disable-next-line no-new-func
        new Function('__root', '__html', '__winAdd', '__docAdd', js)(root, htmlEl, winAdd, docAdd);
        htmlEl.setAttribute('data-theme', lightRef.current ? 'light' : 'dark');
      } catch (err) {
        console.error('Slatesy case study failed to load', err);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      winListeners.forEach(([t, f, o]) => window.removeEventListener(t, f, o));
      docListeners.forEach(([t, f, o]) => document.removeEventListener(t, f, o));
      const root = host && host.shadowRoot;
      if (root) {
        root.querySelectorAll('video').forEach((v) => v.pause());
        root.innerHTML = '';
      }
    };
  }, []);

  useEffect(() => {
    if (htmlRef.current) htmlRef.current.setAttribute('data-theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  const goWork = () => {
    if (onNavigateSection) onNavigateSection('work');
    else if (onBack) onBack();
  };

  const goAbout = () => {
    window.history.pushState(null, '', '/about-experience');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className={`w-full min-h-screen font-sans transition-colors duration-300 selection:bg-[#387FF7] selection:text-white ${isLight ? 'bg-[#FFFFFF] text-[#111111]' : 'bg-[#08080A] text-[#F3F2EE]'}`}>
      {/* TOP NAV, matching the other portfolio case studies */}
      <header className="w-full max-w-[1240px] mx-auto px-4 min-[360px]:px-6 sm:px-10 lg:px-12 py-6 sm:py-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className={`text-[11px] sm:text-sm font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase transition-colors cursor-pointer text-left ${isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#FFFFFF] hover:text-[#818CF8]'}`}
        >
          <span className="sm:hidden whitespace-nowrap">MANISH JOSHI</span><span className="hidden sm:inline">MANISH CHANDRA JOSHI</span>
        </button>

        <nav className="flex items-center gap-3 sm:gap-8 shrink-0">
          <button
            onClick={goWork}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'}`}
          >
            WORK
          </button>
          <button
            onClick={goAbout}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'}`}
          >
            ABOUT
          </button>

          {onToggleTheme && (
            <div className="flex items-center ml-0 sm:ml-2">
              <LeverSwitch isLight={isLight} onToggle={onToggleTheme} />
            </div>
          )}
        </nav>
      </header>

      {/* GO BACK */}
      <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pt-2 pb-10">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider uppercase transition-colors group cursor-pointer ${isLight ? 'text-[#4338CA] hover:text-[#312E81]' : 'text-[#818CF8] hover:text-[#A5B4FC]'}`}
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>GO BACK</span>
        </button>
      </div>

      {/* CASE STUDY CONTENT */}
      <div ref={hostRef} className="w-full" style={{ minHeight: failed ? 0 : '100vh' }} />
      {failed && (
        <p className="max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 py-24 text-[#9E9C94]">
          The case study could not load. Please refresh the page.
        </p>
      )}

      {/* FOOTER, matching the other portfolio case studies */}
      <footer className={`w-full py-12 transition-colors border-t ${isLight ? 'border-neutral-200' : 'border-[#2E2C28]'}`}>
        <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-3 items-center gap-6 sm:gap-8">
          <div className="text-xs font-mono font-medium tracking-[0.08em] text-[#4F46E5] dark:text-[#818CF8] uppercase text-center md:text-left justify-self-center md:justify-self-start">
            MANISH • ALL RIGHTS RESERVED 2026
          </div>

          <div className="justify-self-center flex items-center justify-center">
            <div className="relative group select-none flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95">
              <CharacterAvatar isLight={isLight} hideStatus={true} className="w-16 h-20 sm:w-20 sm:h-24" />
            </div>
          </div>

          <div className={`justify-self-center md:justify-self-end flex items-center gap-6 sm:gap-8 text-xs font-medium tracking-wider uppercase ${isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'}`}>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors">
              X
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors">
              LINKEDIN
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors">
              INSTAGRAM
            </a>
          </div>
        </div>
      </footer>

      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-8 right-8 w-11 h-11 rounded-full shadow-lg border flex items-center justify-center transition-all z-40 cursor-pointer text-base hover:scale-105 active:scale-95 ${isLight ? 'bg-white border-neutral-100 text-[#4F46E5] hover:bg-neutral-50 shadow-[0_4px_20px_rgba(79,70,229,0.12)]' : 'bg-[#18181B] border-[#27272A] text-[#818CF8] hover:bg-[#202024] shadow-[0_4px_20px_rgba(0,0,0,0.5)]'}`}
          aria-label="Scroll to top"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
