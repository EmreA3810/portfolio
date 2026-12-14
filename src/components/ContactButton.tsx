import React from 'react';
import { motion } from 'framer-motion';

interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  label = 'Contact Me',
  onClick,
  className = '',
  href,
  target,
  rel,
  type = 'button',
}) => {
  const content = (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      type={type}
      data-cursor="pointer"
      data-magnetic="true"
      className={`relative inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest cursor-pointer select-none transition-shadow duration-300 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ${className}`}
      style={{
        background: 'linear-gradient(123deg, #2A3FD1 0%, #3D5AFE 55%, #6B82FF 100%)',
        boxShadow: '0px 4px 12px rgba(61, 90, 254, 0.35), 4px 4px 12px rgba(124, 147, 255, 0.45) inset',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
    >
      <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">{label}</span>
    </motion.button>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className="inline-block"
        tabIndex={-1}
      >
        {content}
      </a>
    );
  }

  return content;
};
