import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  /** Used when the project has no public link yet: opens the details modal. */
  onDetails?: () => void;
  className?: string;
}

const BASE_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10 font-medium uppercase tracking-widest transition-colors duration-200 cursor-pointer select-none px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7C93FF]/60';

/**
 * Card action: "Live Demo" if the project is deployed, otherwise "GitHub" if the
 * code is public, otherwise "Details" (opens the modal). Never pretends to be live.
 */
export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  liveUrl,
  liveLabel,
  githubUrl,
  onDetails,
  className = '',
}) => {
  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    'data-cursor': 'pointer',
    'data-magnetic': 'true',
    className: `${BASE_CLASS} ${className}`,
  };

  const href = liveUrl || githubUrl;
  if (href) {
    return (
      <motion.a {...motionProps} href={href} target="_blank" rel="noopener noreferrer">
        <span>{liveUrl ? liveLabel || 'Live Demo' : 'GitHub'}</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} type="button" onClick={onDetails}>
      <span>Details</span>
    </motion.button>
  );
};
