import React, { useEffect } from 'react';
import { ArrowLeft, FileText, Linkedin } from 'lucide-react';

// Exact Experience Data from Resume
const EXPERIENCE_DATA = [
  {
    id: "iit-delhi",
    company: "IIT Delhi",
    role: "Visual Designer Intern",
    period: "Mar 2025 – Jun 2025",
    description: "Designed end-to-end brand identity for UXISM, including logo and comprehensive visual system. Worked on AR-based learning app (Manorama) for children’s education, creating intuitive UI to improve engagement and usability while collaborating with teams on real-world design workflows and iterations."
  },
  {
    id: "freelance-design",
    company: "Freelance",
    role: "Brand & UI/UX Designer",
    period: "Part-time · 2024 – Present",
    description: "Delivered branding and visual identity systems (80%) including logos, packaging, and creatives across client ventures (Pan Delicious, Little Monster, Mr. Medysine, Dibiya). Designed intuitive wireframes, user flows, and high-fidelity UI/UX (20%) across digital products to translate client requirements into effective design solutions."
  }
];

// Exact Education Data from Resume
const EDUCATION_DATA = [
  {
    degree: "Master’s in Design (UI/UX)",
    institution: "DIT University",
    period: "Aug 2024 – May 2026",
    location: "Dehradun, India"
  },
  {
    degree: "Bachelor of Fine Arts (Applied Art)",
    institution: "Institute of Fine Arts",
    period: "Aug 2021 – May 2024",
    location: "India"
  }
];

export default function AboutExperiencePage({ isLight, onBackToHome }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className={`pt-28 sm:pt-32 pb-24 sm:pb-32 min-h-[85vh] transition-colors duration-300 ${
        isLight ? 'bg-[#FAF9F5] text-[#191817]' : 'bg-[#141413] text-[#F3F2EE]'
      }`}
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        {/* Header matching apoorvgupta.com/#/about-experience 1:1 */}
        <header
          className="mb-14 pb-8 border-b transition-colors duration-300"
          style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={onBackToHome}
                className={`p-1.5 -ml-1.5 rounded-lg transition-colors duration-200 cursor-pointer ${
                  isLight
                    ? 'text-[#6B6860] hover:text-[#191817] hover:bg-[#EFECE6]'
                    : 'text-[#8C8A84] hover:text-[#FFFFFF] hover:bg-[#1E1D1A]'
                }`}
                title="Back to home"
                aria-label="Back to home"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1
                className={`text-3xl sm:text-4xl font-display font-bold tracking-tight ${
                  isLight ? 'text-[#191817]' : 'text-[#D4D4D4]'
                }`}
              >
                About me
              </h1>
            </div>

            {/* Resume & LinkedIn Links */}
            <div
              className={`flex items-center gap-4 text-xs font-mono ${
                isLight ? 'text-[#6B6860]' : 'text-[#8C8A84]'
              }`}
            >
              <a
                href="/Manish_Chandra_Joshi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 transition-colors duration-200 cursor-pointer group ${
                  isLight ? 'hover:text-[#191817]' : 'hover:text-[#D4D4D4]'
                }`}
              >
                <FileText
                  className={`w-3.5 h-3.5 transition-colors duration-200 ${
                    isLight ? 'text-[#8A8780] group-hover:text-[#191817]' : 'text-[#666666] group-hover:text-[#D4D4D4]'
                  }`}
                />
                <span>Resume PDF</span>
              </a>
              <span>·</span>
              <a
                href="https://www.linkedin.com/in/joshimanishdesign"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 transition-colors duration-200 cursor-pointer ${
                  isLight ? 'hover:text-[#191817]' : 'hover:text-[#D4D4D4]'
                }`}
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </header>

        {/* Quote & Narrative Section matching reference 1:1 */}
        <section
          className="mb-16 pb-12 border-b transition-colors duration-300"
          style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
        >
          <div className="space-y-6 text-left">
            <blockquote
              id="about-page-quote"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className={`font-serif italic font-normal text-2xl sm:text-[32px] leading-snug tracking-normal text-left ${
                isLight ? 'text-[#191817]' : 'text-[#D4D4D4]'
              }`}
            >
              “I look at the world around me and ask, ‘Does it have to be this way?’”
            </blockquote>

            <p
              id="about-page-intro"
              className={`text-base sm:text-[17px] leading-relaxed text-left ${
                isLight ? 'text-[#3E3C37]' : 'text-[#C7C4BB]'
              }`}
            >
              I'm a product designer focused on creating intuitive digital experiences that solve real user problems. I've worked on brand identity and AR-based learning at IIT Delhi, and built Klay, a Chrome extension that helps designers organize inspiration and streamline research. I care about understanding people, improving usability, and turning complex ideas into simple, useful products. I enjoy bringing research, strategy, and visual design together to create thoughtful experiences that make a meaningful difference.
            </p>
          </div>
        </section>

        {/* 1. EXPERIENCE matching reference 1:1 */}
        <section className="mb-20">
          <h2
            className={`text-xs font-mono uppercase tracking-widest transition-colors duration-200 mb-8 cursor-default ${
              isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'
            }`}
          >
            EXPERIENCE
          </h2>

          <div className="space-y-12">
            {EXPERIENCE_DATA.map((item) => (
              <article key={item.id} id={`page-timeline-item-${item.id}`}>
                <div className="mb-2.5">
                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <h3
                      className={`text-lg sm:text-xl font-display font-semibold ${
                        isLight ? 'text-[#191817]' : 'text-[#D4D4D4]'
                      }`}
                    >
                      {item.company}
                    </h3>
                    <span
                      className={`font-mono text-xs ${
                        isLight ? 'text-[#A09D94]' : 'text-[#55534D]'
                      }`}
                    >
                      /
                    </span>
                    <span
                      className={`text-sm sm:text-base font-medium ${
                        isLight ? 'text-[#3B3934]' : 'text-[#D0CDBF]'
                      }`}
                    >
                      {item.role}
                    </span>
                  </div>
                  <span
                    className={`block font-sans text-[15px] tracking-normal ${
                      isLight ? 'text-[#6B6860]' : 'text-[#8C8A84]'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
                <p
                  className={`text-sm sm:text-[15px] leading-relaxed max-w-2xl ${
                    isLight ? 'text-[#5A5750]' : 'text-[#A6A39A]'
                  }`}
                >
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 2. EDUCATION matching reference 1:1 */}
        <section
          className="mb-20 pt-12 border-t transition-colors duration-300"
          style={{ borderColor: isLight ? '#E8E6DF' : '#242320' }}
        >
          <h2
            className={`text-xs font-mono uppercase tracking-widest transition-colors duration-200 mb-8 cursor-default ${
              isLight ? 'text-[#8A8780]' : 'text-[#8C8A84]'
            }`}
          >
            EDUCATION
          </h2>

          <div className="space-y-8">
            {EDUCATION_DATA.map((edu, idx) => (
              <div key={idx}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <h3
                    className={`text-base sm:text-lg font-display font-semibold ${
                      isLight ? 'text-[#191817]' : 'text-[#D4D4D4]'
                    }`}
                  >
                    {edu.degree}
                  </h3>
                  <span
                    className={`font-mono text-xs ${
                      isLight ? 'text-[#6B6860]' : 'text-[#8C8A84]'
                    }`}
                  >
                    {edu.period}
                  </span>
                </div>
                <div
                  className={`text-sm ${
                    isLight ? 'text-[#3B3934]' : 'text-[#D0CDBF]'
                  }`}
                >
                  {edu.institution} · {edu.location}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sub-page Footer matching reference 1:1 */}
        <div
          className="mt-20 pt-8 border-t text-center text-xs font-mono transition-colors duration-300"
          style={{
            borderColor: isLight ? '#E8E6DF' : '#1F1E1B',
            color: isLight ? '#8A8780' : '#6E6C66'
          }}
        >
          © {new Date().getFullYear()} Manish Chandra Joshi
        </div>
      </div>
    </div>
  );
}
