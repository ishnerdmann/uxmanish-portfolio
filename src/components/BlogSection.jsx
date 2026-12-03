import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { soundEngine } from '../utils/audioSystem';

export default function BlogSection({ isLight }) {
  const { blog } = PORTFOLIO_DATA;

  return (
    <section
      id="blog"
      className="py-20 sm:py-28 border-b transition-colors duration-300 scroll-mt-24"
      style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
    >
      <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#789440]">
              Writing & Essays
            </span>
            <h2 className={`text-3xl sm:text-4xl font-normal tracking-tight mt-1 ${
              isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
            }`}>
              Blog
            </h2>
            <p className={`text-sm mt-1.5 font-light ${
              isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
            }`}>
              Deep-dives into token systems, business metrics, and interaction engineering.
            </p>
          </div>

          <a
            href="https://medium.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-xs font-mono tracking-wider uppercase transition-colors ${
              isLight ? 'text-[#6B6860] hover:text-[#191817]' : 'text-[#8C8A84] hover:text-[#FFFFFF]'
            }`}
          >
            <span>Read on Medium</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Blog Post List */}
        <div className="space-y-4">
          {blog.map((post) => (
            <motion.a
              key={post.id}
              href="#contact"
              onClick={() => soundEngine.playPop()}
              whileHover={{ x: 4 }}
              className={`p-6 sm:p-7 rounded-2xl border block transition-all duration-200 group ${
                isLight
                  ? 'bg-[#FFFFFF] border-[#E8E6DF] hover:border-[#D1CDC4] shadow-sm'
                  : 'bg-[#1C1B18] border-[#242320] hover:border-[#383631]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                <h3 className={`text-lg sm:text-xl font-medium tracking-tight group-hover:text-[#789440] transition-colors flex items-center gap-2 ${
                  isLight ? 'text-[#191817]' : 'text-[#F3F2EE]'
                }`}>
                  <span>{post.title}</span>
                  <ArrowUpRight size={15} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#789440]" />
                </h3>

                <div className="flex items-center gap-2 text-xs font-mono shrink-0">
                  <span className={isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'}>{post.date}</span>
                  <span>·</span>
                  <span className="text-[#789440]">{post.readTime}</span>
                </div>
              </div>

              <p className={`text-sm font-light leading-relaxed max-w-3xl ${
                isLight ? 'text-[#6B6860]' : 'text-[#9E9C94]'
              }`}>
                {post.snippet}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
