import React, { useRef, useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

interface InteractiveCharacterProps {
  className?: string;
}

export const InteractiveCharacter: React.FC<InteractiveCharacterProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth springs for 3D head turning
  const rotateY = useSpring(0, { stiffness: 130, damping: 20, mass: 0.6 });
  const rotateX = useSpring(0, { stiffness: 130, damping: 20, mass: 0.6 });
  const rotateZ = useSpring(0, { stiffness: 130, damping: 20, mass: 0.6 });
  const translateX = useSpring(0, { stiffness: 130, damping: 20, mass: 0.6 });
  const translateY = useSpring(0, { stiffness: 130, damping: 20, mass: 0.6 });

  // Springs for eye pupils tracking the mouse
  const eyeX = useSpring(0, { stiffness: 220, damping: 20 });
  const eyeY = useSpring(0, { stiffness: 220, damping: 20 });

  // Periodic natural blinking
  useEffect(() => {
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
      }, 160);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.25) {
        triggerBlink();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Track mouse coordinates across the entire window
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Normalized coordinates (-1 to 1) based on distance from character center
      const dx = (e.clientX - centerX) / (window.innerWidth * 0.5);
      const dy = (e.clientY - centerY) / (window.innerHeight * 0.5);

      // Clamped normalized factors
      const clampedX = Math.max(-1.4, Math.min(1.4, dx));
      const clampedY = Math.max(-1.2, Math.min(1.2, dy));

      // 3D Head Turning angles
      rotateY.set(clampedX * 18);
      rotateX.set(-clampedY * 12);
      rotateZ.set(clampedX * 2.5);

      // Subtle parallax head translation
      translateX.set(clampedX * 16);
      translateY.set(clampedY * 12);

      // Eye pupils following the mouse
      eyeX.set(clampedX * 7.5);
      eyeY.set(clampedY * 6.5);
    };

    const handleMouseLeave = () => {
      rotateY.set(0);
      rotateX.set(0);
      rotateZ.set(0);
      translateX.set(0);
      translateY.set(0);
      eyeX.set(0);
      eyeY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [rotateY, rotateX, rotateZ, translateX, translateY, eyeX, eyeY]);

  // Click on face to trigger blink
  const handleFaceClick = () => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 200);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleFaceClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative select-none cursor-pointer ${className}`}
      style={{
        perspective: '1200px',
      }}
      title="Jack follows your mouse with his eyes & head! Click to blink."
    >
      {/* 3D Rotating Head Container */}
      <motion.div
        style={{
          rotateY,
          rotateX,
          rotateZ,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        animate={{
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative w-full h-full"
      >
        {/* Base Character Bust Image */}
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
          alt="Emre - Computer Engineering Student"
          className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
          loading="eager"
        />

        {/* Dynamic Interactive Eyes Layer (Viewer's Left & Right Eyes) */}
        {/* Left Eye Socket Container */}
        <div
          className="absolute pointer-events-none overflow-hidden"
          style={{
            left: '42.6%',
            top: '55.3%',
            width: '8.4%',
            height: '9.2%',
            borderRadius: '50% 50% 48% 48% / 55% 55% 45% 45%',
            transform: 'rotate(-2deg)',
          }}
        >
          {/* Eyelid Blink Container */}
          <motion.div
            animate={{ scaleY: isBlinking ? 0.05 : 1 }}
            transition={{ duration: 0.08, ease: 'easeInOut' }}
            className="w-full h-full relative origin-center"
          >
            {/* Sclera Eye Background */}
            <div className="absolute inset-0 bg-[#E8E8EC] rounded-full shadow-[inset_0_2px_4px_rgba(30,20,30,0.5)]" />

            {/* Interactive Pupil & Iris that tracks the mouse */}
            <motion.div
              style={{
                x: eyeX,
                y: eyeY,
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[78%] rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden"
            >
              {/* Iris Gradient */}
              <div
                className="w-full h-full rounded-full relative"
                style={{
                  background:
                    'radial-gradient(circle at 45% 40%, #854924 0%, #4D2612 55%, #271207 90%, #150A04 100%)',
                }}
              >
                {/* Pupil */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] h-[44%] rounded-full bg-[#0D0704] shadow-[0_0_2px_rgba(0,0,0,0.8)]" />

                {/* Specular White Catchlight Reflection */}
                <div className="absolute left-[30%] top-[25%] w-[26%] h-[26%] rounded-full bg-white/95 shadow-[0_0_2px_#ffffff]" />
                <div className="absolute right-[28%] bottom-[28%] w-[12%] h-[12%] rounded-full bg-white/60" />
              </div>
            </motion.div>

            {/* Upper Eyelid Shadow Depth */}
            <div className="absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[#180C08]/50 to-transparent pointer-events-none rounded-t-full" />
          </motion.div>
        </div>

        {/* Right Eye Socket Container */}
        <div
          className="absolute pointer-events-none overflow-hidden"
          style={{
            left: '54.5%',
            top: '55.3%',
            width: '8.4%',
            height: '9.2%',
            borderRadius: '50% 50% 48% 48% / 55% 55% 45% 45%',
            transform: 'rotate(2deg)',
          }}
        >
          {/* Eyelid Blink Container */}
          <motion.div
            animate={{ scaleY: isBlinking ? 0.05 : 1 }}
            transition={{ duration: 0.08, ease: 'easeInOut' }}
            className="w-full h-full relative origin-center"
          >
            {/* Sclera Eye Background */}
            <div className="absolute inset-0 bg-[#E8E8EC] rounded-full shadow-[inset_0_2px_4px_rgba(30,20,30,0.5)]" />

            {/* Interactive Pupil & Iris that tracks the mouse */}
            <motion.div
              style={{
                x: eyeX,
                y: eyeY,
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[78%] rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden"
            >
              {/* Iris Gradient */}
              <div
                className="w-full h-full rounded-full relative"
                style={{
                  background:
                    'radial-gradient(circle at 45% 40%, #854924 0%, #4D2612 55%, #271207 90%, #150A04 100%)',
                }}
              >
                {/* Pupil */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] h-[44%] rounded-full bg-[#0D0704] shadow-[0_0_2px_rgba(0,0,0,0.8)]" />

                {/* Specular White Catchlight Reflection */}
                <div className="absolute left-[30%] top-[25%] w-[26%] h-[26%] rounded-full bg-white/95 shadow-[0_0_2px_#ffffff]" />
                <div className="absolute right-[28%] bottom-[28%] w-[12%] h-[12%] rounded-full bg-white/60" />
              </div>
            </motion.div>

            {/* Upper Eyelid Shadow Depth */}
            <div className="absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[#180C08]/50 to-transparent pointer-events-none rounded-t-full" />
          </motion.div>
        </div>

        {/* Ambient 3D Rim Light Highlight shift based on mouse position */}
        <motion.div
          style={{
            opacity: 0.15,
            x: translateX,
          }}
          className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-tr from-transparent via-[#BBCCD7]/10 to-[#BBCCD7]/20 mix-blend-overlay"
        />
      </motion.div>
    </div>
  );
};
