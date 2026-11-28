import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import { ArrowUp, Terminal, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  lang: Language;
  theme: ThemeMode;
}

export const Footer: React.FC<FooterProps> = ({ lang, theme }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`py-10 sm:py-12 border-t transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-[#090b10] border-white/[0.08] text-slate-400'
          : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                theme === 'dark'
                  ? 'bg-[#0e121a] border-white/[0.1] text-cyan-400'
                  : 'bg-slate-900 border-slate-900 text-white'
              }`}
            >
              <Terminal className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div className="text-left">
              <div className={`font-semibold text-sm ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
                {personalInfo.name}
              </div>
              <div className="text-xs">
                {personalInfo.role[lang]} • DKI Jakarta
              </div>
            </div>
          </div>

          {/* Wrapped Social Links (safe on narrow phones) */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-cyan-500 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>{personalInfo.email}</span>
            </a>
            <span className="hidden sm:inline text-slate-600">•</span>
            <a
              href={`mailto:${personalInfo.secondaryEmail}`}
              className="hover:text-cyan-500 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>{personalInfo.secondaryEmail}</span>
            </a>
            <span className="hidden sm:inline text-slate-600">•</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-500 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>
          </div>

          <button
            id="back-to-top-btn"
            type="button"
            onClick={scrollToTop}
            className={`pressable flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg text-xs font-medium border cursor-pointer ${
              theme === 'dark'
                ? 'border-white/[0.1] bg-[#0e121a] text-slate-300 hover:text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span>{lang === 'id' ? 'Ke atas' : 'Top'}</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>

        <div
          className={`mt-8 pt-6 border-t text-center text-xs ${
            theme === 'dark' ? 'border-white/[0.06] text-slate-500' : 'border-slate-200 text-slate-500'
          }`}
        >
          © {new Date().getFullYear()} {personalInfo.name}.
        </div>
      </div>
    </footer>
  );
};
