import React, { useEffect } from 'react';
import { Project, Language, ThemeMode } from '../types';
import {
  X,
  Layers,
  Calendar,
  Building2,
  UserCheck,
  CheckCircle,
  AlertCircle,
  Cpu,
  TrendingUp,
  ExternalLink,
  ShieldCheck,
  DollarSign,
  Gauge
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  theme: ThemeMode;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
  lang,
  theme
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/70 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id={`project-modal-content-${project.id}`}
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl transition-all ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header Bar */}
        <div className={`sticky top-0 z-10 px-6 py-4 border-b flex items-center justify-between backdrop-blur-md ${
          theme === 'dark' ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded text-xs font-semibold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
              {project.categoryLabel[lang]}
            </span>
            <span className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
              {project.period}
            </span>
          </div>

          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              theme === 'dark'
                ? 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Main Title & Subtitle */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              {lang === 'id' ? project.title : project.titleEn}
            </h2>
            <p className={`text-base font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`}>
              {lang === 'id' ? project.subtitle : project.subtitleEn}
            </p>
          </div>

          {/* Quick Meta Details */}
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl border ${
            theme === 'dark' ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200/80'
          }`}>
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-cyan-500 shrink-0" />
              <div>
                <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'id' ? 'Klien / Organisasi' : 'Client / Organization'}
                </div>
                <div className="text-xs sm:text-sm font-semibold">{project.clientOrOrg}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-blue-500 shrink-0" />
              <div>
                <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'id' ? 'Peran / Tanggung Jawab' : 'Role'}
                </div>
                <div className="text-xs sm:text-sm font-semibold">{project.role[lang]}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-teal-500 shrink-0" />
              <div>
                <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'id' ? 'Periode Eksekusi' : 'Timeline'}
                </div>
                <div className="text-xs sm:text-sm font-semibold">{project.period}</div>
              </div>
            </div>
          </div>

          {/* Extended Enterprise Project Context (if available) */}
          {(project.projectValue || project.responsibilityValue || project.difficulty || project.scale) && (
            <div className={`grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-xl border text-xs ${
              theme === 'dark' ? 'bg-slate-900/50 border-slate-800 text-slate-300' : 'bg-slate-100/70 border-slate-200 text-slate-700'
            }`}>
              {project.projectValue && (
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="block opacity-70 text-[10px] font-semibold uppercase">{lang === 'id' ? 'Nilai Proyek' : 'Project Value'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{project.projectValue}</span>
                  </div>
                </div>
              )}
              {project.responsibilityValue && (
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-500 shrink-0" />
                  <div>
                    <span className="block opacity-70 text-[10px] font-semibold uppercase">{lang === 'id' ? 'Tanggung Jawab' : 'Responsibility'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{project.responsibilityValue}</span>
                  </div>
                </div>
              )}
              {(project.difficulty || project.scale) && (
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-purple-500 shrink-0" />
                  <div>
                    <span className="block opacity-70 text-[10px] font-semibold uppercase">{lang === 'id' ? 'Tingkat & Skala' : 'Difficulty & Scale'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{project.difficulty || project.scale}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Key Metrics / Measurable Results */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-500 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>{lang === 'id' ? 'Dampak & Metrik Terukur' : 'Key Impact & Measurable Metrics'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    theme === 'dark'
                      ? 'bg-slate-950/40 border-slate-800'
                      : 'bg-white border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="text-2xl font-extrabold text-cyan-500 dark:text-cyan-400 mb-0.5">
                    {metric.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    {metric.label[lang]}
                  </div>
                  <div className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    {metric.description[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Problem Statement & Solution Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-5 rounded-xl border ${
              theme === 'dark' ? 'bg-red-950/10 border-red-900/30' : 'bg-red-50/50 border-red-200'
            }`}>
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-sm mb-2">
                <AlertCircle className="w-4 h-4" />
                <span>{lang === 'id' ? 'Tantangan Bisnis & Teknis' : 'Problem & Challenge'}</span>
              </div>
              <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                {project.problemStatement[lang]}
              </p>
            </div>

            <div className={`p-5 rounded-xl border ${
              theme === 'dark' ? 'bg-emerald-950/10 border-emerald-900/30' : 'bg-emerald-50/50 border-emerald-200'
            }`}>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm mb-2">
                <CheckCircle className="w-4 h-4" />
                <span>{lang === 'id' ? 'Solusi Arsitektur' : 'Architectural Solution'}</span>
              </div>
              <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                {project.solution[lang]}
              </p>
            </div>
          </div>

          {/* Architecture Details & Highlights */}
          <div className={`p-6 rounded-xl border ${
            theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-500 mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>{lang === 'id' ? 'Komponen Sistem & Arsitektur' : 'System Components & Architecture'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div>
                <h4 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {lang === 'id' ? 'Komponen Inti' : 'Core Components'}
                </h4>
                <ul className="space-y-1.5">
                  {project.architectureDetails.components.map((comp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-mono">
                      <span className="text-cyan-500 mt-0.5">•</span>
                      <span className={theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {lang === 'id' ? 'Poin Keunggulan' : 'Key Architectural Highlights'}
                </h4>
                <ul className="space-y-2">
                  {project.architectureDetails.highlights.map((high, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>{high[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech Stack Chips */}
            <div className="pt-4 border-t border-slate-800/40 dark:border-slate-800 flex flex-wrap items-center gap-1.5">
              <span className={`text-xs font-semibold mr-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang === 'id' ? 'Teknologi:' : 'Tech Stack:'}
              </span>
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-1 rounded text-xs font-medium border ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-700 text-slate-200'
                      : 'bg-white border-slate-300 text-slate-700 shadow-2xs'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`px-6 py-4 border-t flex items-center justify-between ${
          theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <span className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
            {lang === 'id' ? 'Studi Kasus Portofolio Ir. Heri Fauzan' : 'Case Study by Ir. Heri Fauzan'}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer"
          >
            {lang === 'id' ? 'Tutup' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
