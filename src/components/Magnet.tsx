import React, { useEffect, useRef } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

/**
 * Pulls its children toward the pointer when the pointer is within `padding` px.
 * Writes the transform straight to the DOM so mouse movement never re-renders React.
 */
export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let isActive = false;

    const reset = () => {
      if (!isActive) return;
      isActive = false;
      el.style.transition = inactiveTransition;
      el.style.transform = 'translate3d(0px, 0px, 0)';
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const within =
        e.clientX >= rect.left - padding &&
        e.clientX <= rect.right + padding &&
        e.clientY >= rect.top - padding &&
        e.clientY <= rect.bottom + padding;

      if (!within) {
        reset();
        return;
      }

      const offsetX = (e.clientX - (rect.left + rect.width / 2)) / strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) / strength;
      isActive = true;
      el.style.transition = activeTransition;
      el.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', reset);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', reset);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={elementRef}
      className={`inline-block ${className}`}
      style={{ transform: 'translate3d(0px, 0px, 0)', willChange: 'transform' }}
    >
      {children}
    </div>
  );
};
