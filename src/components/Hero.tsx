import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  ArrowRight,
  ShieldCheck,
  Server,
  Terminal,
  Award,
  Linkedin,
  Mail,
  Layers,
  Command,
  Sparkles
} from 'lucide-react';
import { ArchitectureTerminalPreview } from './ArchitectureTerminalPreview';

interface HeroProps {
  lang: Language;
  theme: ThemeMode;
  onExploreProjects: () => void;
  onOpenContact: () => void;
  onOpenCommandPalette?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  theme,
  onExploreProjects,
  onOpenContact,
  onOpenCommandPalette
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax scroll effects linked to viewport scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgGlowY1 = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const bgGlowY2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], [0, 35]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.4]);

  // Staggered entrance animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="tentang"
      className={`relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden transition-colors ${
        theme === 'dark'
          ? 'bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950 text-slate-100'
          : 'bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900'
      }`}
    >
      {/* Background Ambient Mesh Glow Elements */}
      <motion.div
        style={{ y: bgGlowY1 }}
        className="absolute top-12 left-1/4 -translate-x-1/2 w-[650px] h-[380px] bg-cyan-500/10 dark:bg-cyan-500/8 blur-[130px] pointer-events-none rounded-full"
      />
      <motion.div
        style={{ y: bgGlowY2 }}
        className="absolute top-32 right-10 w-[500px] h-[350px] bg-blue-600/10 dark:bg-blue-600/8 blur-[120px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
        >
          {/* Left Column: Authoritative Executive Pitch */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Badge */}
            <motion.div
              variants={itemVariants}
              id="hero-status-badge"
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-5 border transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900/90 border-slate-800 text-slate-300 shadow-inner'
                  : 'bg-white border-slate-200 text-slate-700 shadow-xs'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>
                {lang === 'id'
                  ? 'Tersedia untuk IT Consulting, Cloud Architecture & Corporate Training'
                  : 'Available for IT Consulting, Cloud Architecture & Corporate Training'}
              </span>
            </motion.div>

            {/* Main Title & Degree Titles */}
            <motion.h1
              variants={itemVariants}
              id="hero-name-title"
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3"
            >
              <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Subtitle / Role */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2 mb-4 text-base sm:text-xl font-medium"
            >
              <span className="text-cyan-500 dark:text-cyan-400 font-bold">
                {personalInfo.role[lang]}
              </span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>
                {personalInfo.tagline[lang]}
              </span>
            </motion.div>

            {/* Executive Summary */}
            <motion.p
              variants={itemVariants}
              id="hero-bio-summary"
              className={`text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {personalInfo.bio[lang]}
            </motion.p>

            {/* Key Certification Pills */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2 mb-8"
              id="hero-cert-badges"
            >
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                theme === 'dark' ? 'bg-slate-900/80 border-blue-500/30 text-blue-300' : 'bg-blue-50/80 border-blue-200 text-blue-700'
              }`}>
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>Azure Solutions Architect Expert</span>
              </div>
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                theme === 'dark' ? 'bg-slate-900/80 border-cyan-500/30 text-cyan-300' : 'bg-cyan-50/80 border-cyan-200 text-cyan-700'
              }`}>
                <Terminal className="w-3.5 h-3.5 text-cyan-500" />
                <span>DevOps Engineer Expert (AZ-400)</span>
              </div>
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                theme === 'dark' ? 'bg-slate-900/80 border-teal-500/30 text-teal-300' : 'bg-teal-50/80 border-teal-200 text-teal-700'
              }`}>
                <Server className="w-3.5 h-3.5 text-teal-500" />
                <span>CKA & FinOps Specialist</span>
              </div>
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                theme === 'dark' ? 'bg-slate-900/80 border-indigo-500/30 text-indigo-300' : 'bg-indigo-50/80 border-indigo-200 text-indigo-700'
              }`}>
                <Award className="w-3.5 h-3.5 text-indigo-500" />
                <span>ITB (S.T.) & Univ. Bakrie (M.M.) Alumni</span>
              </div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 mb-10 w-full"
              id="hero-action-buttons"
            >
              <button
                id="hero-explore-projects-btn"
                onClick={onExploreProjects}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 cursor-pointer group"
              >
                <Layers className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>{lang === 'id' ? 'Lihat Portofolio Proyek' : 'Explore Portfolio Projects'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                id="hero-contact-btn"
                onClick={onOpenContact}
                className={`flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 cursor-pointer ${
                  theme === 'dark'
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white hover:border-slate-600'
                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 hover:border-slate-400 shadow-xs'
                }`}
              >
                <Mail className="w-4 h-4 text-cyan-500" />
                <span>{lang === 'id' ? 'Konsultasi & Kontak' : 'Get in Touch'}</span>
              </button>

              {onOpenCommandPalette && (
                <button
                  onClick={onOpenCommandPalette}
                  className={`hidden sm:flex items-center gap-2 px-4 py-3.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-xs'
                  }`}
                  title="Search & Quick Actions (Ctrl+K)"
                >
                  <Command className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Cmd+K</span>
                </button>
              )}

              <a
                id="hero-linkedin-btn"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3.5 rounded-xl border transition-colors ${
                  theme === 'dark'
                    ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-xs'
                }`}
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Quick Metrics Grid */}
            <motion.div
              variants={itemVariants}
              id="hero-metrics-grid"
              className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl"
            >
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border transition-all text-left ${
                    theme === 'dark'
                      ? 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-cyan-500 dark:text-cyan-400 mb-0.5">
                    {stat.value}
                  </div>
                  <div className={`text-2xs font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    {stat.label[lang]}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Architecture Terminal Cockpit */}
          <div className="lg:col-span-5 w-full">
            <ArchitectureTerminalPreview lang={lang} theme={theme} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
