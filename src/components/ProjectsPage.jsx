import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export default function ProjectsPage({ projects, onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Identity', '3D & WebGL', 'Creative Direction'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  const selectedWorks = filteredProjects.filter((p) => p.isCase);
  const explorations = filteredProjects.filter((p) => !p.isCase);

  return (
    <div className="w-full min-h-screen bg-white pt-28 pb-20 px-6 sm:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12 border-b border-black/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-lay text-xs uppercase tracking-widest text-black/50 block mb-2">
            Index
          </span>
          <h1 className="font-teodor text-4xl sm:text-6xl font-normal text-black tracking-tight">
            Selected Works
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-lay text-xs transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'bg-neutral-100 text-black/70 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Selected Works */}
      <div className="space-y-16 mb-20">
        <h2 className="font-lay text-xs uppercase tracking-widest text-black/40 font-semibold">
          Featured Projects ({selectedWorks.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {selectedWorks.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100 mb-4 border border-black/5 relative">
                {project.type === 'video' ? (
                  <video
                    src={project.mediaUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={project.heroImage || project.mediaUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 shadow-md">
                  <ArrowUpRight className="w-4 h-4 text-black" />
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-teodor text-2xl font-normal text-black group-hover:opacity-75 transition-opacity">
                  {project.title}
                </h3>
                <span className="font-lay text-xs text-black/40 font-medium">
                  {project.year}
                </span>
              </div>

              <p className="font-lay text-xs text-black/60">
                {project.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Explorations Section */}
      {explorations.length > 0 && (
        <div className="pt-12 border-t border-black/10">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="w-4 h-4 text-black/50" />
            <h2 className="font-lay text-xs uppercase tracking-widest text-black/40 font-semibold">
              Explorations & Experiments ({explorations.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {explorations.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => onSelectProject(exp)}
                className="p-5 rounded-xl border border-black/10 hover:border-black/30 transition-all duration-300 cursor-pointer hover:shadow-lg flex flex-col justify-between bg-neutral-50/50 group"
              >
                <div>
                  <div className="w-full aspect-[16/10] rounded-lg overflow-hidden mb-4 bg-neutral-200">
                    {exp.type === 'video' ? (
                      <video
                        src={exp.mediaUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={exp.mediaUrl}
                        alt={exp.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <h4 className="font-teodor text-xl font-normal text-black mb-1 group-hover:opacity-75">
                    {exp.title}
                  </h4>
                  <p className="font-lay text-xs text-black/60 italic mb-4">
                    {exp.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-lay text-black/50 border-t border-black/5 pt-3">
                  <span>{exp.category}</span>
                  <span className="flex items-center gap-0.5 text-black">
                    Details <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
