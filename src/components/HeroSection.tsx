import React, { useEffect, useState } from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';
import { SITE } from '../config/site';
import { HeroPortrait } from './HeroPortrait';

interface HeroSectionProps {
  onContactClick?: () => void;
}

const FULL_HERO_TEXT = "Hi, I'm Emre";

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(false);
  const [isTypingActive, setIsTypingActive] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    const timeouts: number[] = [];

    // Wait until the navbar, bottom bar buttons, and 3D character have smoothly appeared (~1.25s)
    const cursorAppearTimer = window.setTimeout(() => {
      if (isCancelled) return;
      setShowCursor(true);
    }, 1150);
    timeouts.push(cursorAppearTimer);

    const startTypingTimer = window.setTimeout(() => {
      if (isCancelled) return;
      setIsTypingActive(true);

      let currentIndex = 0;
      const typeNextChar = () => {
        if (isCancelled) return;
        currentIndex += 1;
        setTypedText(FULL_HERO_TEXT.slice(0, currentIndex));

        if (currentIndex < FULL_HERO_TEXT.length) {
          const justTypedChar = FULL_HERO_TEXT[currentIndex - 1];
          // Natural computer typing cadence with a brief pause after the comma
          const nextDelay =
            justTypedChar === ','
              ? 260
              : justTypedChar === ' '
              ? 110
              : 85 + Math.floor(Math.random() * 35);

          const nextTimer = window.setTimeout(typeNextChar, nextDelay);
          timeouts.push(nextTimer);
        } else {
          setIsTypingActive(false);
        }
      };

      typeNextChar();
    }, 1400);
    timeouts.push(startTypingTimer);

    return () => {
      isCancelled = true;
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen min-h-[640px] w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C]">
      {/* 1. Navbar */}
      <header className="w-full z-40 px-6 md:px-10 pt-6 md:pt-8">
        <FadeIn delay={0} y={-20} duration={0.7}>
          <nav className="flex items-center justify-between w-full">
            <button
              onClick={() => scrollTo('about')}
              data-cursor="pointer"
              data-magnetic="true"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-none p-0 whitespace-nowrap shrink-0"
            >
              About
            </button>
            <button
              onClick={() => scrollTo('interests')}
              data-cursor="pointer"
              data-magnetic="true"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-none p-0 whitespace-nowrap shrink-0"
            >
              Interests
            </button>
            <button
              onClick={() => scrollTo('projects')}
              data-cursor="pointer"
              data-magnetic="true"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-none p-0 whitespace-nowrap shrink-0"
            >
              Projects
            </button>
            <button
              onClick={() => {
                if (onContactClick) {
                  onContactClick();
                } else {
                  scrollTo('contact');
                }
              }}
              data-cursor="pointer"
              data-magnetic="true"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-none p-0 whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </nav>
        </FadeIn>
      </header>

      {/* 2. Hero Heading (Rendered IN FRONT of the 3D Character at z-20, types in after other elements arrive) */}
      <div className="w-full overflow-hidden text-center z-20 select-none pointer-events-none mt-6 sm:mt-4 md:-mt-5">
        <div className="w-full flex justify-center items-center">
          <h1
            aria-label={FULL_HERO_TEXT}
            className="font-black uppercase tracking-tight leading-none whitespace-nowrap w-full flex items-center justify-center min-h-[1.05em] text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
          >
            <span className="hero-heading">{typedText}</span>
            {showCursor && (
              <span
                aria-hidden="true"
                className={`inline-block rounded-full ml-[0.04em] shrink-0 ${
                  isTypingActive ? 'opacity-100' : 'computer-caret-blink'
                }`}
                style={{
                  width: 'clamp(2.5px, 0.28vw, 4.5px)',
                  height: '0.82em',
                  background:
                    'linear-gradient(180deg, #94A3B8 0%, #FFFFFF 50%, #94A3B8 100%)',
                  boxShadow: '0 0 6px rgba(215, 226, 234, 0.35)',
                }}
              />
            )}
          </h1>
        </div>
      </div>

      {/* 3. Hero Character: Layered BEHIND the Header Text (z-10), Centered, Prominent Scale */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[260px] sm:w-[340px] md:w-[430px] lg:w-[500px] h-[330px] sm:h-[420px] md:h-[520px] lg:h-[600px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto flex items-end justify-center">
        <FadeIn delay={0.6} y={30} duration={0.9} className="w-full h-full flex justify-center items-end">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full h-full flex items-end justify-center"
          >
            <HeroPortrait className="w-full h-full" />
          </Magnet>
        </FadeIn>
      </div>

      {/* 4. Bottom Bar */}
      <div className="w-full z-30 flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 mt-auto">
        {/* Left paragraph + LinkedIn Button (exchanged with GitHub) */}
        <FadeIn delay={0.35} y={20} duration={0.7} className="flex flex-col items-start gap-4">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[280px]"
            style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.35rem)' }}
          >
            {SITE.department} Student, {SITE.university}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <ContactButton
              label="LinkedIn"
              href={SITE.linkedin}
              target="_blank"
            />
            {SITE.resumeUrl && (
              <ContactButton label="Resume" href={SITE.resumeUrl} target="_blank" />
            )}
          </div>
        </FadeIn>

        {/* Right Contact Button */}
        <FadeIn delay={0.5} y={20} duration={0.7}>
          <ContactButton
            onClick={() => {
              if (onContactClick) {
                onContactClick();
              } else {
                scrollTo('contact');
              }
            }}
          />
        </FadeIn>
      </div>
    </section>
  );
};
