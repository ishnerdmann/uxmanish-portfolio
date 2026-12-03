import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../utils/audioSystem';

export default function ProjectModal({ project, isLight, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            soundEngine.playPop();
            onClose();
          }}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Drawer Container */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ type: 'spring', damping: 28, stiffness: 350 }}
          className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl z-10 ${
            isLight
              ? 'bg-[#FFFFFF] border-[#E8E6DF] text-[#191817]'
              : 'bg-[#181715] border-[#2E2C28] text-[#F3F2EE]'
          }`}
        >
          {/* Top Bar with Close Button */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b backdrop-blur-xl bg-inherit/90" style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase bg-[#789440]/15 text-[#789440]">
                {project.tag}
              </span>
              <span className={`text-xs font-mono ${isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'}`}>
                {project.year}
              </span>
            </div>

            <button
              onClick={() => {
                soundEngine.playPop();
                onClose();
              }}
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                isLight
                  ? 'border-[#E8E6DF] hover:bg-[#F2EFE8] text-[#191817]'
                  : 'border-[#2E2C28] hover:bg-[#23221E] text-[#F3F2EE]'
              }`}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Hero Image */}
          <div className="w-full h-64 sm:h-80 overflow-hidden relative">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[#789440]">
                {project.role}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                {project.title}
              </h2>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Impact Stats Grid */}
            <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl border" style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}>
              {project.stats.map((st, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl sm:text-2xl font-bold font-mono text-[#789440]">
                    {st.value}
                  </div>
                  <div className={`text-[11px] font-mono mt-0.5 ${isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'}`}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Overview */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold tracking-tight">Overview & Context</h3>
              <p className={`text-sm sm:text-base leading-relaxed ${isLight ? 'text-[#52504A]' : 'text-[#B0ACA2]'}`}>
                {project.description}
              </p>
              <div className="p-4 rounded-xl bg-[#789440]/10 border border-[#789440]/20 text-[#789440] text-sm">
                <strong>Key Business Outcome:</strong> {project.impact}
              </div>
            </div>

            {/* Deep-dive Case Study */}
            <div className="space-y-4">
              <h3 className="text-base font-semibold tracking-tight">Design Architecture Breakdown</h3>

              <div className="space-y-3">
                <div className={`p-4 rounded-xl border ${isLight ? 'bg-[#FAF8F4] border-[#E8E6DF]' : 'bg-[#1C1B18] border-[#242320]'}`}>
                  <span className="text-xs font-mono uppercase text-[#789440] font-semibold">The Friction & Challenge</span>
                  <p className={`text-sm mt-1 ${isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'}`}>
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className={`p-4 rounded-xl border ${isLight ? 'bg-[#FAF8F4] border-[#E8E6DF]' : 'bg-[#1C1B18] border-[#242320]'}`}>
                  <span className="text-xs font-mono uppercase text-[#789440] font-semibold">The Interaction Solution</span>
                  <p className={`text-sm mt-1 ${isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'}`}>
                    {project.caseStudy.solution}
                  </p>
                </div>

                <div className={`p-4 rounded-xl border ${isLight ? 'bg-[#FAF8F4] border-[#E8E6DF]' : 'bg-[#1C1B18] border-[#242320]'}`}>
                  <span className="text-xs font-mono uppercase text-[#789440] font-semibold">Senior Takeaway</span>
                  <p className={`text-sm mt-1 ${isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'}`}>
                    {project.caseStudy.takeaway}
                  </p>
                </div>
              </div>
            </div>

            {/* Deliverables */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold tracking-tight">Key Deliverables & Artifacts</h3>
              <div className="flex flex-wrap gap-2">
                {project.deliverables.map((deliv, i) => (
                  <span
                    key={i}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border ${
                      isLight
                        ? 'bg-[#FAF8F4] border-[#E8E6DF] text-[#191817]'
                        : 'bg-[#201F1B] border-[#2E2C28] text-[#F3F2EE]'
                    }`}
                  >
                    <CheckCircle2 size={13} className="text-[#789440]" />
                    {deliv}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t" style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}>
              {(project.id === 'hm-checkout' || project.id === 'pan-delicious' || project.id === 'rishihood') ? (
                <button
                  onClick={() => {
                    soundEngine.playPop();
                    onClose();
                    if (project.id === 'hm-checkout') {
                      window.history.pushState(null, '', '/work/hm');
                    } else if (project.id === 'pan-delicious') {
                      window.history.pushState(null, '', '/work/bounty');
                    } else if (project.id === 'rishihood') {
                      window.history.pushState(null, '', '/work/rishiverse');
                    }
                    window.dispatchEvent(new PopStateEvent('popstate'));
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-medium transition-all cursor-pointer ${
                    project.id === 'hm-checkout' ? 'bg-[#D5010F] hover:bg-[#B5000C]' : 'bg-[#789440] hover:bg-[#8EA84E]'
                  }`}
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <span className={`text-xs font-mono ${isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'}`}>
                  Full design system teardown available under NDA
                </span>
              )}
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-current text-sm font-medium border border-current/20 transition-all cursor-pointer"
              >
                <span>Request Walkthrough</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
