import React, { useEffect, useRef } from 'react';

interface HeroPortraitProps {
  className?: string;
}

/**
 * Hero portrait with a subtle 3D tilt that follows the pointer and a gentle idle bob.
 * Pure CSS transforms on a pre-cut transparent WebP (no WebGL), so it is cheap to load and run.
 */
export const HeroPortrait: React.FC<HeroPortraitProps> = ({ className = '' }) => {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mouse = { x: 0, y: 0 };
    const rot = { x: 0, y: 0, z: 0 };
    let frameId = 0;
    const start = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const animate = (now: number) => {
      const t = (now - start) / 1000;
      const targetY = mouse.x * 4.2 + Math.sin(t * 1.2) * 0.85;
      const targetX = mouse.y * 2.6 + Math.cos(t * 0.9) * 0.55;
      const targetZ = -mouse.x * 0.7;
      rot.x += (targetX - rot.x) * 0.08;
      rot.y += (targetY - rot.y) * 0.08;
      rot.z += (targetZ - rot.z) * 0.08;
      const bob = Math.sin(t * 1.8) * 4.5;

      img.style.transform = `perspective(900px) translate3d(0, ${bob.toFixed(2)}px, 0) rotateX(${rot.x.toFixed(
        2
      )}deg) rotateY(${rot.y.toFixed(2)}deg) rotateZ(${rot.z.toFixed(2)}deg)`;
      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div className={`relative w-full h-full select-none flex items-end justify-center ${className}`}>
      <img
        ref={imgRef}
        src="/hero.webp"
        alt="Illustrated portrait of Emre"
        width={640}
        height={731}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="w-full h-full object-contain object-bottom pointer-events-none will-change-transform"
      />
    </div>
  );
};
