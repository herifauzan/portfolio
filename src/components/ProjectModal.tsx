import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Project, Language, ThemeMode } from '../types';
import {
  X,
  Calendar,
  Building2,
  UserCheck,
  CheckCircle,
  AlertCircle,
  Cpu,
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
  const shouldReduceMotion = useReducedMotion();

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

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          key="project-modal-backdrop"
          id="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-slate-950/75 backdrop-blur-xs overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={`project-modal-${project.id}`}
            id={`project-modal-content-${project.id}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className={`relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl border shadow-2xl ${
              theme === 'dark'
                ? 'bg-[#0e121a] border-white/[0.1] text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Header Bar */}
            <div
              className={`sticky top-0 z-10 px-5 sm:px-6 py-3.5 border-b flex items-center justify-between backdrop-blur-md ${
                theme === 'dark' ? 'bg-[#0e121a]/95 border-white/[0.08]' : 'bg-white/95 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-cyan-500">
                  {project.categoryLabel[lang]}
                </span>
                <span className={`font-mono text-xs tabular-nums ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {project.period}
                </span>
              </div>

              <button
                id="close-project-modal-btn"
                onClick={onClose}
                className={`pressable h-10 w-10 flex items-center justify-center rounded-lg border cursor-pointer ${
                  theme === 'dark'
                    ? 'border-white/[0.1] bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800'
                    : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
                aria-label="Close modal"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-8 space-y-6 sm:space-y-8">
              <div>
                <h2 id="project-modal-title" className="text-xl sm:text-2xl font-semibold tracking-tight mb-1.5">
                  {lang === 'id' ? project.title : project.titleEn}
                </h2>
                <p className={`text-sm sm:text-base font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`}>
                  {lang === 'id' ? project.subtitle : project.subtitleEn}
                </p>
              </div>

              {/* Meta Details */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border ${
                  theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.75} />
                  <div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Sektor / Organisasi' : 'Sector / Organization'}
                    </div>
                    <div className="text-xs sm:text-sm font-medium">{project.clientOrOrg}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <UserCheck className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.75} />
                  <div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Peran' : 'Role'}
                    </div>
                    <div className="text-xs sm:text-sm font-medium">{project.role[lang]}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.75} />
                  <div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Periode' : 'Timeline'}
                    </div>
                    <div className="text-xs sm:text-sm font-medium font-mono tabular-nums">{project.period}</div>
                  </div>
                </div>
              </div>

              {(project.projectValue || project.responsibilityValue || project.difficulty || project.scale) && (
                <div
                  className={`grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl border text-xs ${
                    theme === 'dark'
                      ? 'bg-slate-900/40 border-white/[0.08] text-slate-300'
                      : 'bg-slate-100/70 border-slate-200 text-slate-700'
                  }`}
                >
                  {project.projectValue && (
                    <div className="flex items-center gap-2.5">
                      <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={1.75} />
                      <div>
                        <span className="block text-[11px] text-slate-400">{lang === 'id' ? 'Nilai Proyek' : 'Project Value'}</span>
                        <span className="font-semibold tabular-nums text-slate-900 dark:text-white">{project.projectValue}</span>
                      </div>
                    </div>
                  )}
                  {project.responsibilityValue && (
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-cyan-500 shrink-0" strokeWidth={1.75} />
                      <div>
                        <span className="block text-[11px] text-slate-400">{lang === 'id' ? 'Tanggung Jawab' : 'Responsibility'}</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{project.responsibilityValue}</span>
                      </div>
                    </div>
                  )}
                  {(project.difficulty || project.scale) && (
                    <div className="flex items-center gap-2.5">
                      <Gauge className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.75} />
                      <div>
                        <span className="block text-[11px] text-slate-400">{lang === 'id' ? 'Tingkat & Skala' : 'Complexity & Scale'}</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{project.difficulty || project.scale}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Metrics */}
              <div>
                <h3 className="text-sm font-semibold mb-3">
                  {lang === 'id' ? 'Dampak & metrik terukur' : 'Measured outcomes'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border ${
                        theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="text-xl sm:text-2xl font-semibold tabular-nums text-cyan-500 mb-0.5">
                        {metric.value}
                      </div>
                      <div className="text-xs font-medium text-slate-800 dark:text-slate-200 mb-1">
                        {metric.label[lang]}
                      </div>
                      <div className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        {metric.description[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div
                  className={`p-5 rounded-xl border ${
                    theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-red-500 font-medium text-sm mb-2">
                    <AlertCircle className="w-4 h-4" strokeWidth={1.75} />
                    <span>{lang === 'id' ? 'Tantangan' : 'Challenge'}</span>
                  </div>
                  <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    {project.problemStatement[lang]}
                  </p>
                </div>

                <div
                  className={`p-5 rounded-xl border ${
                    theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-emerald-500 font-medium text-sm mb-2">
                    <CheckCircle className="w-4 h-4" strokeWidth={1.75} />
                    <span>{lang === 'id' ? 'Solusi arsitektur' : 'Architecture solution'}</span>
                  </div>
                  <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    {project.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Architecture Details */}
              <div
                className={`p-5 sm:p-6 rounded-xl border ${
                  theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-500" strokeWidth={1.75} />
                  <span>{lang === 'id' ? 'Komponen sistem & keunggulan' : 'System components & highlights'}</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <h4 className={`text-xs font-medium mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      {lang === 'id' ? 'Komponen inti' : 'Core components'}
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
                    <h4 className={`text-xs font-medium mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      {lang === 'id' ? 'Poin keunggulan' : 'Key highlights'}
                    </h4>
                    <ul className="space-y-2">
                      {project.architectureDetails.highlights.map((high, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" strokeWidth={1.75} />
                          <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>{high[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`pt-4 border-t flex flex-wrap items-center gap-1.5 ${
                  theme === 'dark' ? 'border-white/[0.08]' : 'border-slate-200'
                }`}>
                  <span className={`text-xs font-medium mr-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    {lang === 'id' ? 'Teknologi:' : 'Stack:'}
                  </span>
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-0.5 rounded text-xs font-mono border ${
                        theme === 'dark'
                          ? 'bg-[#0e121a] border-white/[0.08] text-slate-300'
                          : 'bg-white border-slate-300 text-slate-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div
              className={`px-5 sm:px-6 py-4 border-t flex items-center justify-between ${
                theme === 'dark' ? 'bg-[#0b0e14] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                Ir. Heri Fauzan, S.T., M.M.
              </span>
              <button
                onClick={onClose}
                className={`pressable h-10 px-4 rounded-lg text-xs font-semibold cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-slate-800 text-slate-100 hover:bg-slate-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {lang === 'id' ? 'Tutup' : 'Close'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
