import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Copy, Check, ArrowUp, Mail, ExternalLink, Play, X, FileText, Sparkles, Video, Download } from 'lucide-react';
import { soundEngine } from '../utils/audioSystem';

export default function ContactFooter({ isLight }) {
  const { contact } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [showVideoResume, setShowVideoResume] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const copyEmail = () => {
    soundEngine.playPop();
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToTop = () => {
    soundEngine.playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowVideoResume(false);
    };
    if (showVideoResume) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showVideoResume]);

  return (
    <footer id="contact" className="py-20 sm:py-28 transition-colors duration-300 scroll-mt-20">
      <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 space-y-16">
        {/* Main CTA Block */}
        <div className="max-w-2xl space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#789440]">
            Get In Touch
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight ${
            isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
          }`}>
            Let's build something remarkable together.
          </h2>
          <p className={`text-base sm:text-lg font-light leading-relaxed ${
            isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
          }`}>
            Whether you're looking for an independent creative partner to build a distinctive brand from scratch, craft artisanal packaging, or design an intuitive UI/UX system—my inbox is always open.
          </p>

          {/* Email Copy Interaction */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={copyEmail}
              className="group inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 max-w-full rounded-full bg-[#789440] text-white text-sm font-medium hover:bg-[#8EA84E] active:scale-95 transition-all shadow-glow cursor-pointer relative"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span className="font-mono text-[12px] sm:text-sm break-all text-left">{contact.email}</span>

              {/* Tooltip */}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.9 }}
                    animate={{ opacity: 1, y: -28, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.9 }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-black text-white text-[11px] font-mono rounded-md shadow-lg pointer-events-none whitespace-nowrap"
                  >
                    Copied to clipboard! ✓
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <a
              href={`mailto:${contact.email}`}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-medium transition-colors ${
                isLight
                  ? 'border-[#E8E6DF] text-[#191817] hover:bg-[#F2EFE8]'
                  : 'border-[#2E2C28] text-[#F3F2EE] hover:bg-[#23221E]'
              }`}
            >
              <Mail size={16} />
              <span>Send Direct Email</span>
            </a>
          </div>
        </div>

        {/* Social Links Row */}
        <div className="pt-8 border-t flex flex-wrap items-center justify-between gap-6" style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}>
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {contact.socials.map((soc) => {
              if (soc.isVideo || soc.name === "Video Resume") {
                return (
                  <button
                    key={soc.name}
                    type="button"
                    onClick={() => {
                      soundEngine.playPop();
                      setShowVideoResume(true);
                    }}
                    className={`text-sm font-mono transition-colors hover:text-[#789440] flex items-center gap-1 cursor-pointer group bg-transparent border-none p-0 ${
                      isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
                    }`}
                  >
                    <span className="group-hover:underline underline-offset-4">{soc.name}</span>
                    <span className="text-[10px] opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                  </button>
                );
              }
              return (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playPop()}
                  className={`text-sm font-mono transition-colors hover:text-[#789440] flex items-center gap-1 group ${
                    isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
                  }`}
                >
                  <span className="group-hover:underline underline-offset-4">{soc.name}</span>
                  <span className="text-[10px] opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                </a>
              );
            })}
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono transition-all cursor-pointer ${
              isLight
                ? 'border-[#E8E6DF] bg-[#FAF8F4] text-[#191817] hover:bg-[#F2EFE8]'
                : 'border-[#2E2C28] bg-[#1C1B18] text-[#F3F2EE] hover:bg-[#2A2824]'
            }`}
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>

        {/* Copyright & Location Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#8C8A84] pt-2">
          <span>
            © {new Date().getFullYear()} Manish Joshi. Designed & engineered with craft.
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#789440]" />
            <span>Based in Delhi, India · Available for Global Projects</span>
          </span>
        </div>
      </div>

      {/* Video Resume Modal */}
      <AnimatePresence>
        {showVideoResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVideoResume(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-3xl rounded-3xl overflow-hidden border shadow-2xl flex flex-col ${
                isLight ? 'bg-[#FFFFFF] border-[#E8E6DF]' : 'bg-[#1C1B18] border-[#2E2C28]'
              }`}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: isLight ? '#E8E6DF' : '#282723' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#789440]/15 text-[#789440] flex items-center justify-center">
                    <Video size={16} />
                  </div>
                  <div>
                    <h3 className={`text-base font-medium tracking-tight ${isLight ? 'text-[#191817]' : 'text-white'}`}>
                      Manish Joshi — Video Resume
                    </h3>
                    <p className="text-xs font-mono text-[#8C8A84]">
                      Senior Product Designer & Brand Architect · Delhi, India
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowVideoResume(false)}
                  className="p-2 rounded-full hover:bg-white/10 text-[#8C8A84] hover:text-white transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Video Player Area */}
              <div className="relative aspect-video bg-black/90 flex items-center justify-center overflow-hidden">
                {!videoError ? (
                  <video
                    src="/videos/video_resume.mp4"
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                    onError={() => setVideoError(true)}
                  />
                ) : (
                  <div className="text-center p-8 max-w-md space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#789440]/20 text-[#789440] border border-[#789440]/30 flex items-center justify-center mx-auto shadow-lg">
                      <Play size={28} className="translate-x-0.5" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-white text-base font-medium">Video Resume Presentation</h4>
                      <p className="text-xs text-[#9E9C94] leading-relaxed">
                        To load your personal walkthrough, drop your mp4 clip into:
                      </p>
                      <code className="inline-block text-[11px] font-mono bg-[#141413] border border-[#2E2C28] text-[#789440] px-2.5 py-1 rounded">
                        public/videos/video_resume.mp4
                      </code>
                    </div>
                    <div className="pt-2 flex items-center justify-center gap-3">
                      <a
                        href="/Manish_Chandra_Joshi_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#789440] hover:bg-[#8EA84E] text-white text-xs font-mono font-medium transition-colors shadow-sm"
                      >
                        <Download size={13} />
                        <span>Download PDF Resume</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer / Bio Strip */}
              <div className="px-6 py-4 border-t flex flex-wrap items-center justify-between gap-4" style={{ borderColor: isLight ? '#E8E6DF' : '#282723' }}>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-full bg-[#789440]/15 text-[#789440] border border-[#789440]/20">
                    Product Systems
                  </span>
                  <span className={`px-2.5 py-1 rounded-full border ${isLight ? 'border-[#E8E6DF] text-[#6B6860]' : 'border-[#2E2C28] text-[#9E9C94]'}`}>
                    Brand Identity
                  </span>
                  <span className={`px-2.5 py-1 rounded-full border ${isLight ? 'border-[#E8E6DF] text-[#6B6860]' : 'border-[#2E2C28] text-[#9E9C94]'}`}>
                    1 Patent Published
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="/Manish_Chandra_Joshi_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono transition-colors ${
                      isLight ? 'border-[#E8E6DF] text-[#191817] hover:bg-[#F2EFE8]' : 'border-[#2E2C28] text-[#F3F2EE] hover:bg-[#2A2824]'
                    }`}
                  >
                    <FileText size={12} />
                    <span>View PDF</span>
                  </a>
                  <a
                    href="mailto:joshi.manishchandra@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#789440] text-white text-xs font-mono font-medium hover:bg-[#8EA84E] transition-colors"
                  >
                    <Mail size={12} />
                    <span>Hire Manish</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
