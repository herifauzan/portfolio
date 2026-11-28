import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { personalInfo } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  FileText,
  Terminal,
  Search
} from 'lucide-react';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  activeSection: string;
  onOpenResume: () => void;
  onOpenCommandPalette?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  activeSection,
  onOpenResume,
  onOpenCommandPalette
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'tentang', href: '#tentang', label: lang === 'id' ? 'Tentang' : 'About' },
    { id: 'proyek', href: '#proyek', label: lang === 'id' ? 'Proyek' : 'Projects' },
    { id: 'pengalaman', href: '#pengalaman', label: lang === 'id' ? 'Pengalaman' : 'Experience' },
    { id: 'keahlian', href: '#keahlian', label: lang === 'id' ? 'Keahlian' : 'Skills' },
    { id: 'finops-calculator', href: '#finops-calculator', label: lang === 'id' ? 'Kalkulator FinOps' : 'FinOps Tool' },
    { id: 'sertifikasi', href: '#sertifikasi', label: lang === 'id' ? 'Sertifikasi & Buku' : 'Certs & Books' },
    { id: 'kontak', href: '#kontak', label: lang === 'id' ? 'Kontak' : 'Contact' }
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: shouldReduceMotion ? 'auto' : 'smooth'
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-200 border-b ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-slate-950/90 backdrop-blur-md border-white/[0.08]'
            : 'bg-white/92 backdrop-blur-md border-slate-900/[0.08]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo & Wordmark (Flat Solid Mark, No Gradient Tile) */}
          <a
            href="#tentang"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
            }}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg pr-2"
            id="brand-logo-link"
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors duration-150 ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-cyan-400 group-hover:border-cyan-500/40'
                  : 'bg-slate-900 border-slate-900 text-white group-hover:bg-slate-800'
              }`}
            >
              <Terminal className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span
                  className={`font-semibold text-sm sm:text-base tracking-tight ${
                    theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
                  }`}
                >
                  {personalInfo.shortName}
                </span>
                <span
                  className={`hidden xs:inline-block font-mono text-[11px] font-medium px-1.5 py-0.5 rounded border ${
                    theme === 'dark'
                      ? 'bg-slate-900 text-slate-300 border-slate-800'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  Ir. S.T. M.M.
                </span>
              </div>
              <span
                className={`text-xs ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                } hidden sm:inline-block`}
              >
                IT Consultant & Multi-Cloud Architect
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" id="desktop-nav" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => scrollTo(link.href)}
                  className={`pressable px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer border ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-cyan-400 bg-slate-900 border-white/[0.08]'
                        : 'text-cyan-700 bg-slate-100 border-slate-200'
                      : theme === 'dark'
                      ? 'text-slate-300 border-transparent hover:text-white hover:bg-slate-900/60'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls (Desktop / Tablet) */}
          <div className="hidden sm:flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                onClick={onOpenCommandPalette}
                className={`pressable flex items-center gap-2 h-9 px-2.5 rounded-lg text-xs font-medium border cursor-pointer ${
                  theme === 'dark'
                    ? 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
                title="Search / Actions (Ctrl+K)"
                aria-label="Open quick command palette"
              >
                <Search className="w-3.5 h-3.5 text-cyan-500" strokeWidth={1.75} />
                <span className="hidden xl:inline">{lang === 'id' ? 'Cari' : 'Search'}</span>
                <kbd
                  className={`text-[11px] font-mono font-medium px-1.5 py-0.5 rounded border ${
                    theme === 'dark'
                      ? 'bg-slate-950 text-slate-300 border-slate-800'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  ⌘K
                </kbd>
              </button>
            )}

            <button
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className={`pressable flex items-center gap-1.5 h-9 px-2.5 rounded-lg text-xs font-medium border cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white hover:border-slate-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300'
              }`}
              title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              <Globe className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
              <span className="font-mono font-medium">{lang.toUpperCase()}</span>
            </button>

            <button
              id="theme-toggle-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`pressable h-9 w-9 flex items-center justify-center rounded-lg border cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white hover:border-slate-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300'
              }`}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
            </button>

            <button
              id="view-resume-nav-btn"
              onClick={onOpenResume}
              className={`pressable hidden md:flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-100 text-slate-950 hover:bg-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{lang === 'id' ? 'Ringkasan CV' : 'Quick CV'}</span>
            </button>
          </div>

          {/* Mobile Compact Action Bar & Menu Toggle (>= 44px touch targets) */}
          <div className="flex items-center gap-1.5 lg:hidden">
            {onOpenCommandPalette && (
              <button
                onClick={onOpenCommandPalette}
                className={`pressable sm:hidden h-11 w-11 flex items-center justify-center rounded-lg border cursor-pointer ${
                  theme === 'dark'
                    ? 'border-slate-800 bg-slate-900/70 text-slate-300'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
                aria-label="Search commands"
              >
                <Search className="w-4 h-4" strokeWidth={1.75} />
              </button>
            )}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`pressable sm:hidden h-11 w-11 flex items-center justify-center rounded-lg border cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900/70 text-slate-300'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`pressable h-11 w-11 flex items-center justify-center rounded-lg border cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900 text-slate-200'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-dropdown-menu"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-dropdown-menu"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
            className={`lg:hidden px-4 pt-2 pb-6 border-b backdrop-blur-xl max-h-[calc(100dvh-4rem)] overflow-y-auto ${
              theme === 'dark'
                ? 'bg-slate-950/98 border-slate-800 text-slate-100'
                : 'bg-white/98 border-slate-200 text-slate-900 shadow-lg'
            }`}
          >
            <nav className="flex flex-col space-y-1 mb-5" aria-label="Mobile Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.href)}
                    className={`pressable text-left min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium cursor-pointer border ${
                      isActive
                        ? theme === 'dark'
                          ? 'text-cyan-400 bg-slate-900 border-white/[0.08] font-semibold'
                          : 'text-cyan-700 bg-slate-100 border-slate-200 font-semibold'
                        : theme === 'dark'
                        ? 'text-slate-300 border-transparent hover:bg-slate-900/70'
                        : 'text-slate-700 border-transparent hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            <div
              className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <button
                onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
                className={`pressable flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                  theme === 'dark'
                    ? 'border-slate-800 bg-slate-900 text-slate-200'
                    : 'border-slate-200 bg-slate-100 text-slate-700'
                }`}
              >
                <Globe className="w-4 h-4 text-slate-400" strokeWidth={1.75} />
                <span>{lang === 'id' ? 'English (EN)' : 'Bahasa (ID)'}</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className={`pressable flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-900 text-white'
                }`}
              >
                <FileText className="w-4 h-4" strokeWidth={1.75} />
                <span>{lang === 'id' ? 'Ringkasan CV' : 'Quick CV'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
