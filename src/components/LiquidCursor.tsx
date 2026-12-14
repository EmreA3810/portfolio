import React, { useEffect, useRef, useState } from 'react';

/**
 * Single-circle Liquid & Frosted Glass Cursor
 * - A single elegant glass circle with fluid inertia and subtle velocity squash
 * - Expands smoothly over buttons & interactive elements
 * - Morphs into a frosted glass badge with contextual text ("View") over project cards
 * - Zero trailing dots (only one unified circle)
 */
export const LiquidCursor: React.FC = () => {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'badge'>('default');
  const [isOverLightSection, setIsOverLightSection] = useState(false);

  // Single cursor element ref
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Physics coordinates
  const mousePos = useRef({ x: -100, y: -100 });
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  // State flags
  const isMouseDown = useRef(false);
  const isVisible = useRef(false);
  const activeMagneticEl = useRef<HTMLElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  // Mirrors cursorMode so the render loop can read it without re-subscribing listeners.
  const cursorModeRef = useRef<'default' | 'pointer' | 'badge'>('default');

  // Check device capabilities (desktop mouse only)
  useEffect(() => {
    const checkSupport = () => {
      const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const isDesktopWidth = window.innerWidth >= 768;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return hasFinePointer && isDesktopWidth && !prefersReducedMotion;
    };

    const supported = checkSupport();
    setIsSupported(supported);

    if (supported) {
      document.body.classList.add('has-custom-cursor');
    }

    const handleResize = () => {
      const stillSupported = checkSupport();
      setIsSupported(stillSupported);
      if (stillSupported) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isSupported) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible.current) {
        isVisible.current = true;
        currentPos.current = { x: e.clientX, y: e.clientY };
      }

      mousePos.current = { x: e.clientX, y: e.clientY };
      targetPos.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isOverLight = !!target.closest('#interests');
      setIsOverLightSection(isOverLight);

      const interactiveEl = target.closest<HTMLElement>(
        '[data-cursor], [data-magnetic="true"], button, a, nav button'
      );

      if (interactiveEl) {
        const cursorData = interactiveEl.getAttribute('data-cursor');
        // Only small controls get the magnetic pull. Pulling a whole card makes it
        // fight its own hover animation and looks like stutter.
        const magneticAttr = interactiveEl.getAttribute('data-magnetic');
        const elRect = interactiveEl.getBoundingClientRect();
        const isSmall = elRect.width <= 260 && elRect.height <= 90;
        const isMagnetic =
          magneticAttr === 'true' ||
          (magneticAttr !== 'false' &&
            isSmall &&
            (interactiveEl.tagName === 'BUTTON' || interactiveEl.tagName === 'A'));

        if (cursorData && cursorData !== 'pointer') {
          cursorModeRef.current = 'badge';
          setCursorMode('badge');
          setActiveLabel(cursorData);
        } else {
          cursorModeRef.current = 'pointer';
          setCursorMode('pointer');
          setActiveLabel('');
        }

        if (isMagnetic) {
          const rect = elRect;
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const distX = e.clientX - centerX;
          const distY = e.clientY - centerY;

          interactiveEl.style.transform = `translate3d(${distX * 0.16}px, ${distY * 0.16}px, 0)`;
          interactiveEl.style.transition = 'transform 0.1s ease-out';
          activeMagneticEl.current = interactiveEl;

          targetPos.current = {
            x: centerX + distX * 0.35,
            y: centerY + distY * 0.35,
          };
        } else if (activeMagneticEl.current) {
          resetMagneticElement(activeMagneticEl.current);
          activeMagneticEl.current = null;
        }
      } else {
        cursorModeRef.current = 'default';
        setCursorMode('default');
        setActiveLabel('');

        if (activeMagneticEl.current) {
          resetMagneticElement(activeMagneticEl.current);
          activeMagneticEl.current = null;
        }
      }
    };

    const resetMagneticElement = (el: HTMLElement) => {
      el.style.transform = 'translate3d(0px, 0px, 0)';
      el.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    };

    const handleMouseDown = () => {
      isMouseDown.current = true;
    };

    const handleMouseUp = () => {
      isMouseDown.current = false;
    };

    const handleMouseLeave = () => {
      isVisible.current = false;
      if (activeMagneticEl.current) {
        resetMagneticElement(activeMagneticEl.current);
        activeMagneticEl.current = null;
      }
    };

    const handleMouseEnter = () => {
      isVisible.current = true;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Single cursor render loop
    const render = () => {
      const cursor = cursorRef.current;

      if (cursor && isVisible.current) {
        const ease = 0.20;
        const maxStretch = 0.30;

        currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
        currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

        const vx = targetPos.current.x - currentPos.current.x;
        const vy = targetPos.current.y - currentPos.current.y;
        const speed = Math.hypot(vx, vy);
        const angle = Math.atan2(vy, vx);

        let stretch = 0;
        let rotAngle = 0;
        if (cursorModeRef.current === 'default') {
          stretch = Math.min(speed * 0.003, maxStretch);
          rotAngle = angle;
        }

        const clickScale = isMouseDown.current ? 0.85 : 1;

        cursor.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%) rotate(${rotAngle}rad) scale(${
          (1 + stretch) * clickScale
        }, ${(1 - stretch * 0.5) * clickScale})`;

        cursor.style.opacity = isVisible.current ? '1' : '0';
      } else if (cursor) {
        cursor.style.opacity = '0';
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    animationFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      if (activeMagneticEl.current) {
        resetMagneticElement(activeMagneticEl.current);
      }
    };
  }, [isSupported]);

  if (!isSupported) {
    return null;
  }

  const isBadge = cursorMode === 'badge';
  const isPointer = cursorMode === 'pointer';

  // Sizing: default = 18px glass circle, pointer = 48px glass circle, badge = 88px frosted badge
  const size = isBadge ? 88 : isPointer ? 48 : 18;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[999999] flex items-center justify-center will-change-transform transition-[width,height,background-color,border,box-shadow,backdrop-filter] duration-250 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '9999px',
        backgroundColor: isOverLightSection
          ? isBadge
            ? 'rgba(12, 12, 12, 0.8)'
            : isPointer
            ? 'rgba(61, 90, 254, 0.16)'
            : 'rgba(12, 12, 12, 0.35)'
          : isBadge
          ? 'rgba(255, 255, 255, 0.18)'
          : isPointer
          ? 'rgba(255, 255, 255, 0.22)'
          : 'rgba(255, 255, 255, 0.35)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: isOverLightSection
          ? isPointer
            ? '1px solid rgba(61, 90, 254, 0.45)'
            : '1px solid rgba(12, 12, 12, 0.35)'
          : isBadge || isPointer
          ? '1px solid rgba(255, 255, 255, 0.45)'
          : '1px solid rgba(255, 255, 255, 0.65)',
        boxShadow: isBadge
          ? '0 12px 35px rgba(0, 0, 0, 0.45)'
          : isPointer
          ? '0 8px 25px rgba(0, 0, 0, 0.3)'
          : '0 2px 10px rgba(0, 0, 0, 0.2)',
      }}
    >
      {/* Contextual Text Badge with Crossfade */}
      <span
        ref={labelRef}
        className="font-['Kanit',sans-serif] font-medium uppercase tracking-wider text-white select-none transition-[opacity,transform] duration-200 ease-out text-xs sm:text-sm text-center drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
        style={{
          opacity: isBadge && activeLabel ? 1 : 0,
          transform: isBadge && activeLabel ? 'translateY(0)' : 'translateY(4px)',
        }}
      >
        {activeLabel}
      </span>
    </div>
  );
};
