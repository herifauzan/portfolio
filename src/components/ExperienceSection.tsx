import React, { useState } from 'react';
import { experiencesData } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Building,
  Sparkles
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

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="pengalaman"
      className={`py-20 md:py-28 transition-colors ${
        theme === 'dark' ? 'bg-slate-900/60 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-cyan-500 bg-cyan-500/10 border border-cyan-500/20 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Rekam Jejak Profesional' : 'Professional Track Record'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {lang === 'id' ? 'Pengalaman & Kepemimpinan TI' : 'Work Experience & Leadership'}
          </h2>
          <p className={`mt-2 text-base ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Perjalanan karir dari software development hingga konsultan arsitektur cloud enterprise di Accenture dan eComindo.'
              : 'Career journey spanning hands-on software development to enterprise cloud architecture consulting at Accenture and eComindo.'}
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-700/50 dark:border-slate-800 ml-4 sm:ml-8 space-y-10" id="experience-timeline">
          {experiencesData.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative pl-6 sm:pl-10 group" id={`exp-item-${exp.id}`}>
                {/* Timeline Dot Icon */}
                <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  exp.isCurrent
                    ? 'bg-cyan-500 border-cyan-300 text-slate-950 shadow-md shadow-cyan-500/30'
                    : theme === 'dark'
                    ? 'bg-slate-900 border-slate-700 text-slate-400 group-hover:border-cyan-500 group-hover:text-cyan-400'
                    : 'bg-white border-slate-300 text-slate-500 group-hover:border-cyan-600 group-hover:text-cyan-600 shadow-2xs'
                }`}>
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                {/* Experience Card */}
                <div
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    theme === 'dark'
                      ? 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  {/* Card Header clickable */}
                  <div
                    onClick={() => toggleExpand(exp.id)}
                    className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                          {lang === 'id' ? exp.role : exp.roleEn}
                        </span>
                        {exp.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                            {lang === 'id' ? 'Posisi Saat Ini' : 'Current Role'}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium">
                        <span className="text-cyan-500 dark:text-cyan-400 font-semibold flex items-center gap-1">
                          <Building className="w-3.5 h-3.5" />
                          {exp.company}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className={`flex items-center gap-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className={`text-xs font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                          {lang === 'id' ? exp.period : exp.periodEn}
                        </div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          {lang === 'id' ? exp.duration : exp.durationEn}
                        </div>
                      </div>

                      <div className={`p-1.5 rounded-lg border ${
                        theme === 'dark' ? 'border-slate-800 bg-slate-900 text-slate-400' : 'border-slate-200 bg-white text-slate-600'
                      }`}>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Section */}
                  {isExpanded && (
                    <div className={`px-5 pb-6 sm:px-6 pt-2 border-t ${
                      theme === 'dark' ? 'border-slate-800/80 bg-slate-900/40' : 'border-slate-200/80 bg-white/70'
                    }`}>
                      <p className={`text-sm leading-relaxed mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                        {exp.summary[lang]}
                      </p>

                      {/* Key Bullet Achievements */}
                      <div className="space-y-2 mb-5">
                        <div className={`text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                          {lang === 'id' ? 'Capaian & Kontribusi Utama:' : 'Key Achievements & Deliverables:'}
                        </div>
                        {exp.achievements.map((ach, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                            <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                            <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                              {ach[lang]}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Used */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-800/40 dark:border-slate-800">
                        <span className={`text-xs font-semibold mr-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          {lang === 'id' ? 'Teknologi & Domain:' : 'Technologies:'}
                        </span>
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className={`px-2 py-0.5 rounded text-xs font-mono font-medium border ${
                              theme === 'dark'
                                ? 'bg-slate-950 border-slate-800 text-slate-300'
                                : 'bg-slate-100 border-slate-200 text-slate-800'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
