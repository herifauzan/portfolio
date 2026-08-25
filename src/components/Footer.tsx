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
      className={`py-12 border-t transition-colors ${
        theme === 'dark'
          ? 'bg-slate-950 border-slate-900 text-slate-400'
          : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
              theme === 'dark' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-white'
            }`}>
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className={`font-bold text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                {personalInfo.name}
              </div>
              <div className="text-xs">
                {personalInfo.role[lang]} • DKI Jakarta
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs">
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-cyan-500 transition-colors flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{personalInfo.email}</span>
            </a>
            <span>•</span>
            <a
              href={`mailto:${personalInfo.secondaryEmail}`}
              className="hover:text-cyan-500 transition-colors flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{personalInfo.secondaryEmail}</span>
            </a>
            <span>•</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-500 transition-colors flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Back to top button */}
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              theme === 'dark'
                ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span>{lang === 'id' ? 'Kembali ke Atas' : 'Back to Top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/40 text-center text-xs opacity-75">
          © {new Date().getFullYear()} {personalInfo.name}. {lang === 'id' ? 'Seluruh hak cipta dilindungi.' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  );
};
