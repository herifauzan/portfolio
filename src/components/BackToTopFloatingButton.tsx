import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface BackToTopFloatingButtonProps {
  theme: ThemeMode;
  lang: Language;
}

export const BackToTopFloatingButton: React.FC<BackToTopFloatingButtonProps> = ({ theme, lang }) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past roughly the hero section (e.g. 400px)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      id="floating-back-to-top-btn"
      onClick={scrollToTop}
      aria-label={lang === 'id' ? 'Kembali ke atas halaman' : 'Back to top of page'}
      title={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
      className={`fixed bottom-24 right-6 z-40 p-3 rounded-full shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center border group ${
        theme === 'dark'
          ? 'bg-slate-900/90 text-cyan-400 border-slate-700/80 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 shadow-cyan-950/40 backdrop-blur-md'
          : 'bg-white/95 text-cyan-700 border-slate-200 hover:bg-cyan-600 hover:text-white hover:border-cyan-600 shadow-slate-400/30 backdrop-blur-md'
      }`}
    >
      <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
};
