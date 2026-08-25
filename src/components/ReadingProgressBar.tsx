import React, { useEffect, useState } from 'react';
import { ThemeMode } from '../types';

interface ReadingProgressBarProps {
  theme?: ThemeMode;
}

export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = ({ theme = 'dark' }) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const scrollPercentage = (totalScroll / windowHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, scrollPercentage)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      id="reading-progress-container"
      role="progressbar"
      aria-valuenow={Math.round(scrollProgress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
      className="fixed top-0 left-0 right-0 z-60 h-[3px] w-full bg-transparent pointer-events-none"
    >
      <div
        id="reading-progress-bar"
        className={`h-full transition-[width] duration-75 ease-out ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]'
            : 'bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 shadow-[0_0_8px_rgba(2,132,199,0.4)]'
        }`}
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};
