import React, { useEffect } from 'react';
import {
  personalInfo,
  experiencesData,
  certificationsData,
  publicationsData,
  educationData,
  honorsData,
  languagesSpoken
} from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  X,
  Printer,
  Mail,
  Linkedin,
  Globe,
  MapPin,
  ShieldCheck,
  Award,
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

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="resume-modal-content"
        className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border shadow-2xl transition-all ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Top Control Bar */}
        <div className={`sticky top-0 z-10 px-6 py-3.5 border-b flex items-center justify-between backdrop-blur-md ${
          theme === 'dark' ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm">
              {lang === 'id' ? 'Curriculum Vitae (CV) Resmi' : 'Official Curriculum Vitae'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="print-resume-btn"
              onClick={handlePrint}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Cetak / PDF' : 'Print / Save PDF'}</span>
            </button>

            <button
              id="close-resume-modal-btn"
              onClick={onClose}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white'
                  : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Close CV preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-10 space-y-8 font-sans" id="printable-resume-area">
          {/* Header */}
          <div className="border-b border-slate-700/40 pb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1">
              {personalInfo.name}
            </h1>
            <p className="text-sm sm:text-base font-semibold text-cyan-600 dark:text-cyan-400 mb-4">
              {personalInfo.role[lang]} • {personalInfo.tagline[lang]}
            </p>

            <div className="flex flex-wrap gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                {personalInfo.location}
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-500" />
                {personalInfo.email}
              </a>
              <a
                href={`mailto:${personalInfo.secondaryEmail}`}
                className="flex items-center gap-1.5 hover:text-cyan-500 transition-colors text-slate-400"
              >
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                {personalInfo.secondaryEmail}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-cyan-500 underline"
              >
                <Linkedin className="w-3.5 h-3.5" />
                linkedin.com/in/{personalInfo.linkedinHandle}
              </a>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-2">
              {lang === 'id' ? 'Ringkasan Profesional' : 'Executive Summary'}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {personalInfo.bio[lang]}
            </p>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-4 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Pengalaman Kerja' : 'Professional Experience'}</span>
            </h2>

            <div className="space-y-6">
              {experiencesData.map((exp) => (
                <div key={exp.id} className="border-l-2 border-slate-700/50 pl-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between text-xs sm:text-sm">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {lang === 'id' ? exp.role : exp.roleEn} — <span className="text-cyan-500">{exp.company}</span>
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {lang === 'id' ? exp.period : exp.periodEn}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {exp.summary[lang]}
                  </p>
                  <ul className="list-disc list-inside text-xs space-y-1 text-slate-700 dark:text-slate-300">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx}>{ach[lang]}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Publications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? `Sertifikasi Kompetensi Resmi (${certificationsData.length})` : `Official Certifications (${certificationsData.length})`}</span>
              </h2>
              <div className="space-y-2 text-xs max-h-80 overflow-y-auto pr-1">
                {certificationsData.map((c) => (
                  <div key={c.id} className="p-2.5 rounded-lg border border-slate-800 bg-slate-950/40">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] px-1.5 py-0.2 rounded font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        {c.issuer}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {c.period}
                      </span>
                    </div>
                    <div className="font-bold text-slate-900 dark:text-white leading-tight mb-0.5">{c.name}</div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>{c.code}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-3 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Buku & Publikasi' : 'Publications'}</span>
              </h2>
              <div className="space-y-2 text-xs">
                {publicationsData.map((p) => (
                  <div key={p.id} className="p-2.5 rounded-lg border border-slate-800 bg-slate-950/40">
                    <div className="font-bold text-slate-900 dark:text-white">{p.title}</div>
                    <div className="text-slate-400">{lang === 'id' ? p.type : p.typeEn}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Pendidikan' : 'Education'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-3 rounded-lg border border-slate-800 bg-slate-950/40">
                  <div className="font-bold text-slate-900 dark:text-white">{edu.institution}</div>
                  <div className="text-cyan-500 font-medium">{edu.degree} - {edu.field}</div>
                  <div className="text-slate-400 font-mono">{edu.period}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
