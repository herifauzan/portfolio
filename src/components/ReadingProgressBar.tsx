import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { ThemeMode } from '../types';

interface ReadingProgressBarProps {
  theme?: ThemeMode;
}

export const ReadingProgressBar: React.FC<ReadingProgressBarProps> = ({ theme = 'dark' }) => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001
  });

  return (
    <div
      id="reading-progress-container"
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-60 h-[2px] w-full bg-transparent pointer-events-none"
    >
      <motion.div
        id="reading-progress-bar"
        className={`h-full w-full origin-left ${
          theme === 'dark' ? 'bg-cyan-400' : 'bg-cyan-600'
        }`}
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      />
    </div>
  );
};
