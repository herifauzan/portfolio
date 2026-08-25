import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  FileText,
  Send,
  Terminal,
  Layers
} from 'lucide-react';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  activeSection: string;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  activeSection,
  onOpenResume
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'tentang', href: '#tentang', label: lang === 'id' ? 'Tentang' : 'About' },
    { id: 'proyek', href: '#proyek', label: lang === 'id' ? 'Proyek' : 'Projects' },
    { id: 'pengalaman', href: '#pengalaman', label: lang === 'id' ? 'Pengalaman' : 'Experience' },
    { id: 'keahlian', href: '#keahlian', label: lang === 'id' ? 'Keahlian' : 'Skills' },
    { id: 'finops-calculator', href: '#finops-calculator', label: lang === 'id' ? 'Kalkulator FinOps' : 'FinOps Tool' },
    { id: 'sertifikasi', href: '#sertifikasi', label: lang === 'id' ? 'Sertifikasi & Buku' : 'Certs & Books' },
    { id: 'kontak', href: '#kontak', label: lang === 'id' ? 'Kontak' : 'Contact' },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group focus:outline-none"
            id="brand-logo-link"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-transform duration-300 group-hover:scale-105 ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'bg-gradient-to-br from-cyan-600 to-blue-700 text-white shadow-md shadow-blue-500/20'
            }`}>
              <Terminal className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className={`font-bold text-base tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                  {personalInfo.shortName}
                </span>
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Ir. S.T. M.M.
                </span>
              </div>
              <span className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} hidden sm:inline-block`}>
                IT Consultant & Multi-Cloud Architect
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" id="desktop-nav">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => scrollTo(link.href)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/40'
                        : 'text-cyan-700 bg-cyan-50 border border-cyan-200'
                      : theme === 'dark'
                      ? 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls: Lang toggle, Theme toggle, Resume, Contact */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Switcher */}
            <button
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-700'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:text-slate-900 hover:border-slate-300'
              }`}
              title={lang === 'id' ? 'Ganti ke Bahasa Inggris' : 'Switch to Indonesian'}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-semibold">{lang.toUpperCase()}</span>
            </button>

            {/* Theme Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900/60 text-amber-400 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title={theme === 'dark' ? 'Mode Terang (Light)' : 'Mode Gelap (Dark)'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Resume Preview Modal Trigger */}
            <button
              id="view-resume-nav-btn"
              onClick={onOpenResume}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:border-slate-600'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400 shadow-sm'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-cyan-500" />
              <span>{lang === 'id' ? 'Ringkasan CV' : 'Quick CV'}</span>
            </button>

            {/* Quick Contact CTA */}
            <button
              id="nav-contact-cta-btn"
              onClick={() => scrollTo('#kontak')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Hubungi' : 'Contact'}</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              id="mobile-lang-toggle"
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className={`p-2 rounded-lg text-xs font-bold border ${
                theme === 'dark' ? 'border-slate-800 bg-slate-900 text-cyan-400' : 'border-slate-200 bg-slate-100 text-slate-800'
              }`}
            >
              {lang.toUpperCase()}
            </button>
            <button
              id="mobile-theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-lg border ${
                theme === 'dark' ? 'border-slate-800 bg-slate-900 text-amber-400' : 'border-slate-200 bg-slate-100 text-slate-700'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border ${
                theme === 'dark' ? 'border-slate-800 bg-slate-900 text-slate-200' : 'border-slate-200 bg-slate-100 text-slate-700'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className={`sm:hidden border-b px-4 pt-3 pb-6 space-y-2 ${
            theme === 'dark'
              ? 'bg-slate-950/98 border-slate-800 shadow-xl'
              : 'bg-white/98 border-slate-200 shadow-md'
          }`}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.href)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? theme === 'dark'
                    ? 'bg-cyan-950/60 text-cyan-400 border border-cyan-800/50'
                    : 'bg-cyan-50 text-cyan-700 border border-cyan-200'
                  : theme === 'dark'
                  ? 'text-slate-300 hover:bg-slate-900'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {link.label}
            </button>
          ))}

          <div className="pt-3 border-t border-slate-800/60 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium border ${
                theme === 'dark' ? 'border-slate-700 bg-slate-900 text-slate-200' : 'border-slate-300 bg-slate-50 text-slate-800'
              }`}
            >
              <FileText className="w-4 h-4 text-cyan-500" />
              <span>{lang === 'id' ? 'Buka Ringkasan CV / Resume' : 'View Quick CV / Resume'}</span>
            </button>
            <button
              onClick={() => scrollTo('#kontak')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400"
            >
              <Send className="w-4 h-4" />
              <span>{lang === 'id' ? 'Hubungi Konsultan' : 'Get In Touch'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
