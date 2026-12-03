import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Play, X, Clock, Video, FileVideo, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audioSystem';

export default function VideosSection({ isLight }) {
  const videos = PORTFOLIO_DATA.videos || PORTFOLIO_DATA.speaking || [];
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoError, setVideoError] = useState(false);

  // Reset video error state whenever selected video changes
  useEffect(() => {
    setVideoError(false);
  }, [selectedVideo]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    if (selectedVideo) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVideo]);

  return (
    <section
      id="videos"
      className="py-20 sm:py-28 border-b transition-colors duration-300 scroll-mt-24"
      style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
    >
      <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#789440]">
            <Film size={13} className="text-[#789440]" />
            <span>Screen Recordings & Demos</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-normal tracking-tight ${
            isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
          }`}>
            Videos & Walkthroughs
          </h2>
          <p className={`text-base font-light leading-relaxed ${
            isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
          }`}>
            A curated showcase of actual Figma screen recordings, high-fidelity interaction prototypes, and spatial brand walk-throughs demonstrating craft in motion.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {videos.map((vid) => (
            <motion.div
              key={vid.id}
              whileHover={{ y: -4 }}
              onClick={() => {
                soundEngine.playPop();
                setSelectedVideo(vid);
              }}
              className={`group flex flex-col rounded-3xl overflow-hidden border cursor-pointer transition-all duration-300 ${
                isLight
                  ? 'bg-[#FFFFFF] border-[#E8E6DF] hover:border-[#D1CDC4] shadow-sm'
                  : 'bg-[#1C1B18] border-[#242320] hover:border-[#383631]'
              }`}
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                {/* Centered Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#789440] group-hover:text-white transition-all shadow-xl">
                    <Play size={18} className="translate-x-0.5 fill-current" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-mono flex items-center gap-1 border border-white/10">
                  <Clock size={11} className="text-[#8EA84E]" />
                  <span>{vid.duration}</span>
                </div>

                {/* Category Pill */}
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-[#8EA84E] border border-white/10">
                  {vid.category || vid.event}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-5 flex flex-col justify-between flex-grow space-y-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase text-[#789440]">
                    {vid.category || vid.event} · {vid.year}
                  </span>
                  <h3 className={`text-base font-medium leading-snug group-hover:text-[#8EA84E] transition-colors ${
                    isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
                  }`}>
                    {vid.title}
                  </h3>
                  {vid.description && (
                    <p className={`text-xs line-clamp-2 leading-relaxed ${
                      isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
                    }`}>
                      {vid.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {vid.tags && vid.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                        isLight ? 'bg-[#F2EFE8] text-[#6B6860]' : 'bg-[#252420] text-[#8C8A84]'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Player Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={(e) => {
                if (e.target === e.currentTarget) setSelectedVideo(null);
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="relative bg-[#1C1B18] border border-[#2E2C28] p-5 sm:p-7 rounded-3xl shadow-2xl max-w-2xl w-full text-white space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between border-b border-[#2E2C28] pb-3 gap-4">
                  <div>
                    <span className="text-xs font-mono text-[#789440] uppercase">
                      {selectedVideo.category || selectedVideo.event} · {selectedVideo.year}
                    </span>
                    <h4 className="text-lg sm:text-xl font-medium mt-0.5">
                      {selectedVideo.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="p-1.5 rounded-full hover:bg-white/10 hover:text-[#789440] transition-colors cursor-pointer shrink-0"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Video Playback Area */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-[#2E2C28] flex items-center justify-center">
                  {!videoError && selectedVideo.videoUrl ? (
                    <video
                      key={selectedVideo.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain"
                      src={selectedVideo.videoUrl}
                      onError={() => setVideoError(true)}
                    >
                      Your browser does not support HTML5 video.
                    </video>
                  ) : null}

                  {/* Fallback Screen if .mp4 is not yet dropped into public/videos/ */}
                  {(videoError || !selectedVideo.videoUrl) && (
                    <div className="p-6 text-center space-y-4 max-w-md">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#789440]/10 border border-[#789440]/30 flex items-center justify-center text-[#789440]">
                        <FileVideo size={28} />
                      </div>
                      <div className="space-y-1.5">
                        <h5 className="text-base font-medium text-[#F3F2EE]">
                          Drop Your Video File
                        </h5>
                        <p className="text-xs text-[#9E9C94] leading-relaxed">
                          Place your screen recording in the <code className="text-[#789440] bg-black/60 px-1.5 py-0.5 rounded font-mono">public/videos/</code> folder with the filename:
                        </p>
                        <div className="mt-2 inline-block px-3 py-1.5 rounded-lg bg-[#252420] border border-[#383631] font-mono text-xs text-[#789440]">
                          {selectedVideo.videoUrl ? selectedVideo.videoUrl.replace(/^\//, '') : 'public/videos/demo.mp4'}
                        </div>
                      </div>
                      <p className="text-[11px] text-[#716F68]">
                        Supports MP4, WebM, and MOV formats.
                      </p>
                    </div>
                  )}
                </div>

                {/* Video Meta Info */}
                <div className="space-y-2 pt-1">
                  {selectedVideo.description && (
                    <p className="text-xs text-[#9E9C94] leading-relaxed">
                      {selectedVideo.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2E2C28]/60 text-xs font-mono text-[#8C8A84]">
                    <div className="flex items-center gap-2">
                      <Clock size={12} className="text-[#789440]" />
                      <span>Duration: {selectedVideo.duration}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedVideo(null)}
                        className="px-4 py-1.5 rounded-full bg-[#789440] text-white font-semibold hover:bg-[#8EA84E] transition-colors"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// Film icon component helper if Film is not exported or to ensure no import breaks
function Film(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || 24}
      height={props.size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 3v18" />
      <path d="M3 7.5h4" />
      <path d="M3 12h18" />
      <path d="M3 16.5h4" />
      <path d="M17 3v18" />
      <path d="M17 7.5h4" />
      <path d="M17 16.5h4" />
    </svg>
  );
}
