import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/projectsData';
import { ArrowUpRight, Award, Mail, Globe, MapPin } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-white pt-28 pb-24 px-6 sm:px-12 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-16"
      >
        {/* Bio Header */}
        <div className="space-y-6 border-b border-black/10 pb-12">
          <div className="flex items-center gap-2 font-lay text-xs uppercase tracking-widest text-black/50">
            <MapPin className="w-3.5 h-3.5 text-black/70" />
            <span>Based in {ABOUT_DATA.location}</span>
          </div>

          <h1 className="font-teodor text-4xl sm:text-6xl font-normal text-black leading-tight max-w-3xl">
            {ABOUT_DATA.bio}
          </h1>

          <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-lay text-black/70">
            <span>Currently working for:</span>
            <a
              href={ABOUT_DATA.studioUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-black hover:text-white transition-all duration-300 font-medium flex items-center gap-1 border border-black/5"
            >
              <Globe className="w-3.5 h-3.5" />
              {ABOUT_DATA.studio}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Awards Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 font-lay text-xs uppercase tracking-widest text-black/40 font-semibold">
            <Award className="w-4 h-4 text-black/60" />
            <span>Recognitions & Awards</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ABOUT_DATA.awards.map((award, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-black/10 bg-neutral-50/50 flex flex-col justify-between hover:border-black/30 transition-colors"
              >
                <span className="font-teodor text-3xl font-normal text-black mb-2">
                  {award.count}
                </span>
                <span className="font-lay text-xs text-black/60 font-medium">
                  {award.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="space-y-6 pt-6 border-t border-black/10">
          <h2 className="font-lay text-xs uppercase tracking-widest text-black/40 font-semibold">
            Capabilities & Specializations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ABOUT_DATA.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-black/5 bg-neutral-50 font-lay text-sm text-black/80 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Links */}
        <div className="pt-12 border-t border-black/10 space-y-6">
          <h2 className="font-lay text-xs uppercase tracking-widest text-black/40 font-semibold">
            Get in Touch
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 rounded-2xl bg-black text-white">
            <div>
              <span className="font-lay text-xs text-white/50 block mb-1">
                Direct Inquiry
              </span>
              <a
                href={`mailto:${ABOUT_DATA.email}`}
                className="font-teodor text-2xl sm:text-3xl text-white hover:underline flex items-center gap-2"
              >
                <Mail className="w-6 h-6" />
                {ABOUT_DATA.email}
              </a>
            </div>

            <a
              href={`mailto:${ABOUT_DATA.email}`}
              className="px-6 py-3 rounded-full bg-white text-black font-lay text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-1.5 self-start sm:self-center"
            >
              <span>Send Message</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Socials */}
          <div className="pt-6 flex flex-wrap gap-4">
            {ABOUT_DATA.socials.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-black/10 font-lay text-xs text-black/80 hover:bg-black hover:text-white transition-all duration-300 flex items-center gap-1"
              >
                <span>{social.name}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
