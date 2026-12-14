import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Slim, single-line scroll progress indicator at the very top of the viewport.
 * Uses width percentage instead of scaleX so the gradient never squashes or bleeds downward,
 * and omits any background track so only a single clean line is ever visible.
 */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.0005,
  });

  const width = useTransform(smoothProgress, (v) => `${Math.max(0, Math.min(100, v * 100))}%`);
  const opacity = useTransform(smoothProgress, [0, 0.005, 0.02], [0, 0.6, 1]);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[99990] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className="h-full rounded-r-full"
        style={{
          width,
          opacity,
          background: 'linear-gradient(90deg, #3D5AFE 0%, #7C93FF 100%)',
        }}
      />
    </div>
  );
};
