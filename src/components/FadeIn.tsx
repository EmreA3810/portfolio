import React from 'react';
import { motion } from 'framer-motion';

export interface FadeInProps extends React.HTMLAttributes<HTMLElement> {
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  children: React.ReactNode;
  className?: string;
  as?: string;
  style?: React.CSSProperties;
  id?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  children,
  className = '',
  as = 'div',
  style,
  id,
  ...props
}) => {
  // Uses motion.create() or motion tag map for dynamic element types
  const Component = (motion as Record<string, any>)[as] || motion.create(as as any) || motion.div;

  return (
    <Component
      id={id}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
};
