import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  personalInfo,
  experiencesData,
  certificationsData,
  publicationsData,
  educationData
} from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  X,
  Printer,
  Mail,
  Linkedin,
  MapPin,
  ShieldCheck,
  BookOpen,
  Briefcase,
  GraduationCap
} from 'lucide-react';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  theme: ThemeMode;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({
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

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          id="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-xs overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="resume-modal-content"
            id="resume-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label="Curriculum Vitae"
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
            {/* Top Control Bar */}
            <div
              className={`sticky top-0 z-10 px-5 sm:px-6 py-3.5 border-b flex items-center justify-between backdrop-blur-md ${
                theme === 'dark' ? 'bg-[#0e121a]/95 border-white/[0.08]' : 'bg-white/95 border-slate-200'
              }`}
            >
              <span className="font-semibold text-sm">
                {lang === 'id' ? 'Curriculum Vitae' : 'Curriculum Vitae'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  id="print-resume-btn"
                  type="button"
                  onClick={handlePrint}
                  className={`pressable flex items-center gap-1.5 h-10 px-3.5 rounded-lg text-xs font-medium border cursor-pointer ${
                    theme === 'dark'
                      ? 'border-white/[0.1] bg-slate-900 text-slate-200 hover:bg-slate-800'
                      : 'border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Printer className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{lang === 'id' ? 'Cetak / PDF' : 'Print / PDF'}</span>
                </button>

                <button
                  id="close-resume-modal-btn"
                  type="button"
                  onClick={onClose}
                  className={`pressable h-10 w-10 flex items-center justify-center rounded-lg border cursor-pointer ${
                    theme === 'dark'
                      ? 'border-white/[0.1] bg-slate-900 text-slate-300 hover:text-white'
                      : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                  aria-label="Close CV preview"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Printable Resume Content */}
            <div className="p-5 sm:p-10 space-y-8 font-sans" id="printable-resume-area">
              <div className={`border-b pb-6 ${theme === 'dark' ? 'border-white/[0.08]' : 'border-slate-200'}`}>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-1">
                  {personalInfo.name}
                </h1>
                <p className={`text-sm sm:text-base font-medium mb-4 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`}>
                  {personalInfo.role[lang]} • {personalInfo.tagline[lang]}
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
                    {personalInfo.location}
                  </span>
                  <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors">
                    <Mail className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
                    {personalInfo.email}
                  </a>
                  <a href={`mailto:${personalInfo.secondaryEmail}`} className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
                    {personalInfo.secondaryEmail}
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-cyan-500 underline"
                  >
                    <Linkedin className="w-3.5 h-3.5" strokeWidth={1.75} />
                    linkedin.com/in/{personalInfo.linkedinHandle}
                  </a>
                </div>
              </div>

              <div>
                <h2 className="text-xs font-mono font-medium text-cyan-500 mb-2">
                  {lang === 'id' ? 'Ringkasan profesional' : 'Executive summary'}
                </h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                  {personalInfo.bio[lang]}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-mono font-medium text-cyan-500 mb-4 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{lang === 'id' ? 'Pengalaman kerja' : 'Professional experience'}</span>
                </h2>

                <div className="space-y-6">
                  {experiencesData.map((exp) => (
                    <div
                      key={exp.id}
                      className={`border-l-2 pl-4 space-y-1.5 ${
                        theme === 'dark' ? 'border-white/[0.1]' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {lang === 'id' ? exp.role : exp.roleEn} — <span className="text-cyan-500">{exp.company}</span>
                        </span>
                        <span className="text-xs text-slate-500 font-mono tabular-nums">
                          {lang === 'id' ? exp.period : exp.periodEn}
                        </span>
                      </div>
                      <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        {exp.summary[lang]}
                      </p>
                      <ul className={`list-disc list-inside text-xs space-y-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx}>{ach[lang]}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xs font-mono font-medium text-cyan-500 mb-3 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>
                      {lang === 'id'
                        ? `Sertifikasi resmi (${certificationsData.length})`
                        : `Official certifications (${certificationsData.length})`}
                    </span>
                  </h2>
                  <div className="space-y-2 text-xs max-h-80 overflow-y-auto pr-1">
                    {certificationsData.map((c) => (
                      <div
                        key={c.id}
                        className={`p-2.5 rounded-lg border ${
                          theme === 'dark' ? 'border-white/[0.08] bg-[#090b10]' : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[11px] font-mono font-medium text-cyan-500">{c.issuer}</span>
                          <span className="text-[11px] text-slate-500 font-mono tabular-nums">{c.period}</span>
                        </div>
                        <div className="font-medium text-slate-900 dark:text-slate-100 leading-tight mb-0.5">{c.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{c.code}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono font-medium text-cyan-500 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{lang === 'id' ? 'Buku & publikasi' : 'Books & publications'}</span>
                  </h2>
                  <div className="space-y-2 text-xs">
                    {publicationsData.map((p) => (
                      <div
                        key={p.id}
                        className={`p-2.5 rounded-lg border ${
                          theme === 'dark' ? 'border-white/[0.08] bg-[#090b10]' : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        <div className="font-medium text-slate-900 dark:text-slate-100">{p.title}</div>
                        <div className="text-slate-400">{lang === 'id' ? p.type : p.typeEn}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xs font-mono font-medium text-cyan-500 mb-3 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{lang === 'id' ? 'Pendidikan' : 'Education'}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {educationData.map((edu) => (
                    <div
                      key={edu.id}
                      className={`p-3 rounded-lg border ${
                        theme === 'dark' ? 'border-white/[0.08] bg-[#090b10]' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="font-semibold text-slate-900 dark:text-slate-100">{edu.institution}</div>
                      <div className="text-cyan-500 font-medium">{edu.degree} - {edu.field}</div>
                      <div className="text-slate-400 font-mono tabular-nums">{edu.period}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
