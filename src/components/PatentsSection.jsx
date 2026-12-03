import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../utils/audioSystem';

export default function PatentsSection({ isLight }) {
  const { patents } = PORTFOLIO_DATA;

  return (
    <section
      id="patents"
      className="py-16 sm:py-20 border-b transition-colors duration-300 scroll-mt-24"
      style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
    >
      <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 space-y-8">
        {/* Header - Balanced Spacing */}
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#789440]">
            Intellectual Property
          </span>
          <h2 className={`text-3xl sm:text-4xl font-normal tracking-tight ${
            isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
          }`}>
            Patents & Publications
          </h2>
          <p className={`text-sm sm:text-base font-light leading-relaxed ${
            isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
          }`}>
            Published research and registered intellectual property in accessibility and inclusive design.
          </p>
        </div>

        {/* 2 Symmetrical Balanced Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {patents.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-7 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                isLight
                  ? 'bg-[#FFFFFF] border-[#E8E6DF] hover:border-[#D1CDC4] shadow-sm'
                  : 'bg-[#1C1B18] border-[#242320] hover:border-[#383631]'
              }`}
            >
              <div className="space-y-3">
                {/* Type & Status */}
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-mono tracking-wider uppercase ${
                    isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'
                  }`}>
                    {item.type} · {item.year}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
                    {item.status}
                  </span>
                </div>

                {/* Title with min-height so both cards align horizontally */}
                <div className="min-h-[3.25rem] flex items-center">
                  <h3 className={`text-lg sm:text-xl font-medium tracking-tight leading-snug ${
                    isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
                  }`}>
                    {item.title}
                  </h3>
                </div>

                {/* Publication / Issuing Meta */}
                <div className="text-xs font-mono text-[#789440]">
                  {item.meta}
                </div>

                {/* Clean, short human summary */}
                <p className={`text-xs sm:text-sm leading-relaxed ${
                  isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
                }`}>
                  {item.summary}
                </p>
              </div>

              {/* Bottom Row */}
              <div 
                className="mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs font-mono"
                style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
              >
                <span 
                  className={`text-[11px] font-mono whitespace-nowrap ${
                    isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'
                  }`}
                >
                  {item.identifier}
                </span>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playPop()}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      isLight
                        ? 'bg-[#191817] text-white hover:bg-[#789440] hover:text-white'
                        : 'bg-[#789440] text-white hover:bg-[#8EA84E]'
                    }`}
                  >
                    <span>{item.linkText || 'View Link'}</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
