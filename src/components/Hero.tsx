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
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  theme: ThemeMode;
  onExploreProjects: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  theme,
  onExploreProjects,
  onOpenContact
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
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.4]);

  // Staggered entrance animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="tentang"
      className={`relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden transition-colors ${
        theme === 'dark'
          ? 'bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950 text-slate-100'
          : 'bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900'
      }`}
    >
      {/* Subtle Background Parallax Glow Elements */}
      <motion.div
        style={{ y: bgGlowY1 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/10 dark:bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full"
      />
      <motion.div
        style={{ y: bgGlowY2 }}
        className="absolute top-40 right-10 w-[400px] h-[300px] bg-blue-600/10 dark:bg-blue-600/5 blur-[100px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            id="hero-status-badge"
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6 border transition-all ${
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
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
          >
            <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Subtitle / Role */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-2 mb-6 text-base sm:text-xl font-medium"
          >
            <span className="text-cyan-500 dark:text-cyan-400 font-semibold">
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
            className={`text-base sm:text-lg leading-relaxed mb-8 max-w-3xl font-normal ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {personalInfo.bio[lang]}
          </motion.p>

          {/* Certification & Key Competency Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
            id="hero-cert-badges"
          >
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              theme === 'dark' ? 'bg-slate-900/80 border-blue-500/30 text-blue-300' : 'bg-blue-50/80 border-blue-200 text-blue-700'
            }`}>
              <ShieldCheck className="w-4 h-4 text-blue-500" />
              <span>Azure Solutions Architect Expert</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              theme === 'dark' ? 'bg-slate-900/80 border-cyan-500/30 text-cyan-300' : 'bg-cyan-50/80 border-cyan-200 text-cyan-700'
            }`}>
              <Terminal className="w-4 h-4 text-cyan-500" />
              <span>DevOps Engineer Expert</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              theme === 'dark' ? 'bg-slate-900/80 border-teal-500/30 text-teal-300' : 'bg-teal-50/80 border-teal-200 text-teal-700'
            }`}>
              <Server className="w-4 h-4 text-teal-500" />
              <span>Kubernetes & FinOps Specialist</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              theme === 'dark' ? 'bg-slate-900/80 border-indigo-500/30 text-indigo-300' : 'bg-indigo-50/80 border-indigo-200 text-indigo-700'
            }`}>
              <Award className="w-4 h-4 text-indigo-500" />
              <span>Institut Teknologi Bandung (ITB) Alumni</span>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-14"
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
              className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white hover:border-slate-600'
                  : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 hover:border-slate-400 shadow-xs'
              }`}
            >
              <Mail className="w-4 h-4 text-cyan-500" />
              <span>{lang === 'id' ? 'Konsultasi & Kontak' : 'Get in Touch / Consult'}</span>
            </button>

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
            className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl"
          >
            {personalInfo.stats.map((stat, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all text-left ${
                  theme === 'dark'
                    ? 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-cyan-500 dark:text-cyan-400 mb-1">
                  {stat.value}
                </div>
                <div className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
