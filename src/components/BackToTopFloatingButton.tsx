import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface BackToTopFloatingButtonProps {
  theme: ThemeMode;
  lang: Language;
}

export const BackToTopFloatingButton: React.FC<BackToTopFloatingButtonProps> = ({ theme, lang }) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 420);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="back-to-top-floating"
          id="floating-back-to-top-btn"
          onClick={scrollToTop}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          aria-label={lang === 'id' ? 'Kembali ke atas halaman' : 'Back to top of page'}
          title={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
          className={`pressable fixed bottom-20 right-4 sm:bottom-22 sm:right-6 z-40 h-11 w-11 rounded-xl border shadow-lg cursor-pointer flex items-center justify-center ${
            theme === 'dark'
              ? 'bg-[#0e121a] text-slate-300 border-white/[0.12] hover:text-cyan-400 hover:border-cyan-500/40'
              : 'bg-white text-slate-700 border-slate-200 hover:text-slate-900 hover:border-slate-300'
          }`}
        >
          <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
