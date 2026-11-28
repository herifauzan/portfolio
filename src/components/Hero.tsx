import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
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
  onOpenContact
}) => {
  const shouldReduceMotion = useReducedMotion();

  const ease = [0.23, 1, 0.32, 1] as const;

  const beatTransition = (delay: number, duration = 0.45) =>
    shouldReduceMotion
      ? { duration: 0.2, delay: 0 }
      : { duration, delay, ease };

  const riseInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
  const riseSupportInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 };
  const settleAnimate = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <section
      id="tentang"
      className={`relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-x-clip transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-[#090b10] text-slate-100'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Executive & Architectural Identity */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start text-left">
            {/* Lead: Context label + Main Name + Role */}
            <motion.div
              initial={riseInitial}
              animate={settleAnimate}
              transition={beatTransition(0, 0.45)}
              className="w-full"
            >
              <div
                id="hero-status-badge"
                className={`inline-flex items-center gap-2 font-mono text-xs mb-4 ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span>
                  {lang === 'id'
                    ? 'Jakarta • Konsultan TI, Arsitektur Cloud & Pelatihan Korporat'
                    : 'Jakarta • IT Consulting, Cloud Architecture & Corporate Training'}
                </span>
              </div>

              <h1
                id="hero-name-title"
                className={`text-fluid-hero font-semibold mb-3 ${
                  theme === 'dark' ? 'text-slate-50' : 'text-slate-950'
                }`}
              >
                {personalInfo.name}
              </h1>

              <p className="text-base sm:text-lg font-medium mb-5 leading-snug">
                <span className={theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}>
                  {personalInfo.role[lang]}
                </span>
                <span className={theme === 'dark' ? 'text-slate-600 mx-2' : 'text-slate-300 mx-2'}>
                  /
                </span>
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>
                  {personalInfo.tagline[lang]}
                </span>
              </p>
            </motion.div>

            {/* Support 1: Executive Summary & Quiet Credential Strip */}
            <motion.div
              initial={riseSupportInitial}
              animate={settleAnimate}
              transition={beatTransition(0.06, 0.4)}
              className="w-full"
            >
              <p
                id="hero-bio-summary"
                className={`text-fluid-lead mb-6 max-w-2xl ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {personalInfo.bio[lang]}
              </p>

              {/* Single quiet mono credential ledger (no rainbow pill clutter) */}
              <div
                id="hero-cert-badges"
                className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 py-2.5 px-3.5 rounded-lg border font-mono text-xs mb-8 ${
                  theme === 'dark'
                    ? 'bg-slate-900/50 border-white/[0.08] text-slate-300'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                <span>Azure Architect Expert</span>
                <span className={theme === 'dark' ? 'text-slate-700' : 'text-slate-300'}>|</span>
                <span>DevOps Expert (AZ-400)</span>
                <span className={theme === 'dark' ? 'text-slate-700' : 'text-slate-300'}>|</span>
                <span>CKA &amp; FinOps</span>
                <span className={theme === 'dark' ? 'text-slate-700' : 'text-slate-300'}>|</span>
                <span>ITB (S.T.) &amp; Univ. Bakrie (M.M.)</span>
              </div>
            </motion.div>

            {/* Support 2: Strictly One Primary CTA + One Secondary CTA */}
            <motion.div
              initial={riseSupportInitial}
              animate={settleAnimate}
              transition={beatTransition(0.11, 0.36)}
              className="flex flex-col xs:flex-row sm:flex-row items-stretch xs:items-center gap-3 mb-9 w-full sm:w-auto"
              id="hero-action-buttons"
            >
              <button
                id="hero-explore-projects-btn"
                onClick={onExploreProjects}
                className={`pressable h-11 sm:h-12 px-6 rounded-lg font-semibold text-sm flex items-center justify-center cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {lang === 'id' ? 'Lihat portofolio proyek' : 'Explore portfolio projects'}
              </button>

              <button
                id="hero-contact-btn"
                onClick={onOpenContact}
                className={`pressable h-11 sm:h-12 px-5 rounded-lg font-medium text-sm border flex items-center justify-center cursor-pointer ${
                  theme === 'dark'
                    ? 'border-white/[0.12] bg-slate-900/80 hover:bg-slate-800 text-slate-100'
                    : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800'
                }`}
              >
                {lang === 'id' ? 'Jadwalkan konsultasi' : 'Schedule consultation'}
              </button>
            </motion.div>

            {/* Support 3: Shared Ledger Metrics Strip (Tabular Numbers) */}
            <motion.div
              initial={riseSupportInitial}
              animate={settleAnimate}
              transition={beatTransition(0.15, 0.36)}
              id="hero-metrics-grid"
              className={`w-full grid grid-cols-2 sm:grid-cols-4 rounded-xl border overflow-hidden divide-y sm:divide-y-0 sm:divide-x ${
                theme === 'dark'
                  ? 'bg-[#0e121a] border-white/[0.08] divide-white/[0.08]'
                  : 'bg-white border-slate-200 divide-slate-200'
              }`}
            >
              {personalInfo.stats.map((stat, idx) => (
                <div key={idx} className="p-4 text-left">
                  <div
                    className={`text-2xl font-semibold tabular-nums tracking-tight mb-1 ${
                      idx === 2
                        ? 'text-emerald-500'
                        : theme === 'dark'
                        ? 'text-slate-50'
                        : 'text-slate-900'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className={`text-xs leading-snug ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    {stat.label[lang]}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Architecture Telemetry Console */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={settleAnimate}
            transition={beatTransition(0.14, 0.45)}
            className="lg:col-span-6 xl:col-span-5 w-full"
          >
            <ArchitectureTerminalPreview lang={lang} theme={theme} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
