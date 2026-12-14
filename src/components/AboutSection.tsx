import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { SITE } from '../config/site';

const CORNER_ICONS = [
  {
    src: '/icons/terminal.webp',
    position: 'top-[4%] left-[2%] sm:left-[3%] md:left-[5%] w-[95px] sm:w-[130px] md:w-[150px] lg:w-[185px]',
    delay: 0.1,
    fromLeft: true,
    tilt: '-rotate-12 hover:-rotate-6',
    floatDelay: '',
  },
  {
    src: '/icons/gamepad.webp',
    position: 'top-[4%] right-[2%] sm:right-[3%] md:right-[5%] w-[105px] sm:w-[140px] md:w-[165px] lg:w-[205px]',
    delay: 0.15,
    fromLeft: false,
    tilt: 'rotate-12 hover:rotate-6',
    floatDelay: '[animation-delay:-1.5s]',
  },
  {
    src: '/icons/braces.webp',
    position: 'bottom-[8%] left-[4%] sm:left-[7%] md:left-[10%] w-[80px] sm:w-[110px] md:w-[140px]',
    delay: 0.25,
    fromLeft: true,
    tilt: '-rotate-12 hover:-rotate-6',
    floatDelay: '[animation-delay:-3s]',
  },
  {
    src: '/icons/thunderbolt.webp',
    position: 'bottom-[8%] right-[5%] sm:right-[8%] md:right-[11%] w-[65px] sm:w-[90px] md:w-[115px]',
    delay: 0.3,
    fromLeft: false,
    tilt: 'rotate-12 hover:rotate-6',
    floatDelay: '[animation-delay:-4.5s]',
  },
];

interface AboutSectionProps {
  onContactClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const aboutText =
    "I am a Computer Engineering student at Abdullah Gül University passionate about software engineering, game mechanics, and modern application development. Focused on Java, Python, Godot, ASP.NET, React, SQL, and Flutter mobile apps. Always eager to build, solve complex problems, and contribute to ambitious software projects!";

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden bg-[#0C0C0C]"
    >
      {/* 4 decorative glass objects in the corners */}
      {CORNER_ICONS.map((icon) => (
        <div key={icon.src} className={`absolute z-10 ${icon.position}`} aria-hidden="true">
          <FadeIn delay={icon.delay} x={icon.fromLeft ? -80 : 80} y={0} duration={0.9}>
            <div className={`glass-float ${icon.floatDelay}`}>
              <img
                src={icon.src}
                alt=""
                loading="lazy"
                draggable={false}
                className={`w-full h-auto select-none drop-shadow-[0_18px_30px_rgba(124,147,255,0.18)] transition-transform duration-500 hover:scale-105 ${icon.tilt}`}
              />
            </div>
          </FadeIn>
        </div>
      ))}

      {/* Central Content */}
      <div className="relative z-20 flex flex-col items-center max-w-4xl mx-auto">
        {/* Heading: "About me" */}
        <FadeIn delay={0} y={40} duration={0.7} className="w-full">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Gap between heading/text: gap-10 sm:gap-14 md:gap-16 */}
        <div className="h-10 sm:h-14 md:h-16" />

        {/* Animated paragraph */}
        <div className="w-full flex justify-center">
          <AnimatedText
            text={aboutText}
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
          />
        </div>

        {/* Gap between text block and button: gap-16 sm:gap-20 md:gap-24 */}
        <div className="h-16 sm:h-20 md:h-24" />

        {/* Contact & GitHub buttons (exchanged with LinkedIn) */}
        <FadeIn delay={0.2} y={20} duration={0.7}>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <ContactButton
              onClick={() => {
                if (onContactClick) {
                  onContactClick();
                } else {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />
            <ContactButton
              label="GitHub"
              href={SITE.github}
              target="_blank"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
