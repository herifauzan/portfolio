import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { experiencesData } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  Briefcase,
  MapPin,
  CheckCircle2,
  ChevronDown,
  Building
} from 'lucide-react';

interface ExperienceSectionProps {
  lang: Language;
  theme: ThemeMode;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  lang,
  theme
}) => {
  const [expandedId, setExpandedId] = useState<string | null>('exp-ecomindo-current');
  const shouldReduceMotion = useReducedMotion();

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="pengalaman"
      className={`section-py transition-colors duration-200 ${
        theme === 'dark' ? 'bg-[#0c0f16] text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-14">
          <h2 className="text-fluid-section font-semibold">
            {lang === 'id' ? 'Pengalaman & Kepemimpinan TI' : 'Work Experience & Leadership'}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Perjalanan karir dari software engineering hingga konsultasi arsitektur cloud enterprise di Accenture dan eComindo.'
              : 'Career progression from software engineering to enterprise cloud architecture consulting at Accenture and eComindo.'}
          </p>
        </div>

        {/* Timeline Container */}
        <div
          className={`relative border-l ml-3 sm:ml-4 space-y-6 sm:space-y-8 ${
            theme === 'dark' ? 'border-white/[0.1]' : 'border-slate-200'
          }`}
          id="experience-timeline"
        >
          {experiencesData.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative pl-6 sm:pl-9 group" id={`exp-item-${exp.id}`}>
                {/* Timeline Node */}
                <div
                  className={`absolute -left-[9px] top-6 w-4 h-4 rounded-full border-2 transition-colors duration-150 ${
                    exp.isCurrent
                      ? 'bg-cyan-400 border-[#0c0f16]'
                      : theme === 'dark'
                      ? 'bg-[#0c0f16] border-slate-600 group-hover:border-cyan-400'
                      : 'bg-white border-slate-400 group-hover:border-cyan-600'
                  }`}
                />

                {/* Experience Card */}
                <div
                  className={`rounded-xl border transition-colors duration-150 overflow-hidden ${
                    theme === 'dark'
                      ? 'bg-[#0e121a] border-white/[0.08] hover:border-white/[0.16]'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <span className="text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                          {lang === 'id' ? exp.role : exp.roleEn}
                        </span>
                        {exp.isCurrent && (
                          <span className="font-mono text-[11px] font-medium text-emerald-500">
                            • {lang === 'id' ? 'Saat ini' : 'Current'}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                        <span className="text-cyan-500 font-medium flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>{exp.company}</span>
                        </span>
                        <span className="text-slate-500">•</span>
                        <span className={`flex items-center gap-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className={`text-xs font-mono font-medium tabular-nums ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                          {lang === 'id' ? exp.period : exp.periodEn}
                        </div>
                        <div className={`text-xs tabular-nums ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          {lang === 'id' ? exp.duration : exp.durationEn}
                        </div>
                      </div>

                      <div
                        className={`p-2 rounded-lg border ${
                          theme === 'dark'
                            ? 'border-white/[0.08] bg-[#090b10] text-slate-400'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                        >
                          <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
                        </motion.div>
                      </div>
                    </div>
                  </button>

                  {/* Smooth Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={shouldReduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`px-5 pb-6 sm:px-6 pt-4 border-t ${
                            theme === 'dark' ? 'border-white/[0.08] bg-[#090b10]/50' : 'border-slate-200 bg-white'
                          }`}
                        >
                          <p className={`text-sm leading-relaxed mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                            {exp.summary[lang]}
                          </p>

                          <div className="space-y-2 mb-5">
                            <div className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                              {lang === 'id' ? 'Capaian utama' : 'Key deliverables'}
                            </div>
                            {exp.achievements.map((ach, idx) => (
                              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                                <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" strokeWidth={1.75} />
                                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                                  {ach[lang]}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div
                            className={`flex flex-wrap items-center gap-1.5 pt-3 border-t ${
                              theme === 'dark' ? 'border-white/[0.06]' : 'border-slate-200'
                            }`}
                          >
                            <span className={`text-xs mr-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                              {lang === 'id' ? 'Teknologi:' : 'Stack:'}
                            </span>
                            {exp.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className={`px-2 py-0.5 rounded text-xs font-mono border ${
                                  theme === 'dark'
                                    ? 'bg-[#0e121a] border-white/[0.08] text-slate-300'
                                    : 'bg-slate-100 border-slate-200 text-slate-800'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
