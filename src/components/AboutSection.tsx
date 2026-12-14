import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { SITE } from '../config/site';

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
      {/* 4 Decorative 3D Corner Objects */}
      {/* 1. Top-left: 3D Code Terminal & </> Brackets Object (replaces Moon) */}
      <div
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-auto z-10 w-[125px] sm:w-[165px] md:w-[215px]"
        aria-hidden="true"
      >
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <div
            className="w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:scale-105 hover:-rotate-3"
          >
            <svg
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible"
            >
              <defs>
                {/* 3D Clay / Glossy Body Gradients (Deep Blue -> Electric Blue -> Light Blue) */}
                <linearGradient id="codeBaseDepth" x1="20" y1="30" x2="210" y2="220" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E2B7A" />
                  <stop offset="50%" stopColor="#121A4A" />
                  <stop offset="100%" stopColor="#080B20" />
                </linearGradient>
                <linearGradient id="codeFrontPlate" x1="30" y1="25" x2="195" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C93FF" />
                  <stop offset="45%" stopColor="#3D5AFE" />
                  <stop offset="100%" stopColor="#1E2B7A" />
                </linearGradient>
                <linearGradient id="codeScreen" x1="50" y1="50" x2="185" y2="185" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#141829" />
                  <stop offset="100%" stopColor="#0A0C14" />
                </linearGradient>
                <linearGradient id="bracketGlowCyan" x1="60" y1="75" x2="175" y2="165" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D7E2EA" />
                  <stop offset="45%" stopColor="#7C93FF" />
                  <stop offset="100%" stopColor="#3D5AFE" />
                </linearGradient>
                <linearGradient id="slashGlowPink" x1="105" y1="70" x2="135" y2="168" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#BBCCD7" />
                  <stop offset="100%" stopColor="#646973" />
                </linearGradient>
                <radialGradient id="codeSpecular" cx="0.25" cy="0.2" r="0.65">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#7C93FF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g transform="rotate(-11 120 120)">
                {/* 3D Extruded Back Depth Layer */}
                <rect x="42" y="48" width="166" height="148" rx="36" fill="url(#codeBaseDepth)" />
                {/* 3D Front Beveled Shell */}
                <rect
                  x="30"
                  y="36"
                  width="166"
                  height="148"
                  rx="36"
                  fill="url(#codeFrontPlate)"
                  stroke="#D7E2EA"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                {/* Top Glossy Specular Highlight */}
                <rect x="32" y="38" width="162" height="144" rx="34" fill="url(#codeSpecular)" />

                {/* Recessed 3D Dark Terminal Screen */}
                <rect
                  x="46"
                  y="54"
                  width="134"
                  height="112"
                  rx="24"
                  fill="url(#codeScreen)"
                  stroke="#7C93FF"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                />

                {/* Terminal Window Traffic Dots (Silver & Blue palette) */}
                <circle cx="66" cy="70" r="5.5" fill="#3D5AFE" />
                <circle cx="82" cy="70" r="5.5" fill="#7C93FF" />
                <circle cx="98" cy="70" r="5.5" fill="#BBCCD7" />

                {/* 3D Extruded Shadow of </> */}
                <path
                  d="M90 100 L68 119 L90 138"
                  stroke="#0F172A"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M144 100 L166 119 L144 138"
                  stroke="#0F172A"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M126 94 L108 144"
                  stroke="#1E293B"
                  strokeWidth="11"
                  strokeLinecap="round"
                />

                {/* 3D Extruded Front of </> Code Symbols */}
                <path
                  d="M86 96 L64 115 L86 134"
                  stroke="url(#bracketGlowCyan)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M140 96 L162 115 L140 134"
                  stroke="url(#bracketGlowCyan)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M122 90 L104 140"
                  stroke="url(#slashGlowPink)"
                  strokeWidth="10.5"
                  strokeLinecap="round"
                />

                {/* Specular Shine on </> */}
                <path
                  d="M84 95 L65 112"
                  stroke="#FFFFFF"
                  strokeOpacity="0.7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M121 91 L113 114"
                  stroke="#FFFFFF"
                  strokeOpacity="0.65"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>
        </FadeIn>
      </div>

      {/* 2. Bottom-left: 3D Curly Braces { } & Code Logic Cube (replaces Smile) */}
      <div
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-auto z-10 w-[115px] sm:w-[150px] md:w-[190px]"
        aria-hidden="true"
      >
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <div
            className="w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:scale-105 hover:rotate-3"
          >
            <svg
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible"
            >
              <defs>
                <linearGradient id="cubeBack" x1="30" y1="30" x2="210" y2="215" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1D2B8A" />
                  <stop offset="50%" stopColor="#131B54" />
                  <stop offset="100%" stopColor="#090D26" />
                </linearGradient>
                <linearGradient id="cubeFront" x1="35" y1="30" x2="195" y2="205" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C93FF" />
                  <stop offset="40%" stopColor="#3D5AFE" />
                  <stop offset="80%" stopColor="#2A3FD1" />
                  <stop offset="100%" stopColor="#17237A" />
                </linearGradient>
                <linearGradient id="braceSilver" x1="65" y1="65" x2="175" y2="175" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="45%" stopColor="#D7E2EA" />
                  <stop offset="85%" stopColor="#BBCCD7" />
                  <stop offset="100%" stopColor="#646973" />
                </linearGradient>
                <radialGradient id="cubeGloss" cx="0.28" cy="0.22" r="0.65">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
                  <stop offset="55%" stopColor="#7C93FF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g transform="rotate(9 120 120)">
                {/* 3D Extruded Shadow Base */}
                <rect x="48" y="48" width="154" height="154" rx="42" fill="url(#cubeBack)" />

                {/* Floating 3D Orbiting Node Spheres */}
                <circle cx="38" cy="64" r="13" fill="url(#braceSilver)" />
                <circle cx="35" cy="61" r="4" fill="#FFFFFF" fillOpacity="0.75" />
                <circle cx="204" cy="176" r="15" fill="url(#cubeFront)" stroke="#D7E2EA" strokeOpacity="0.5" strokeWidth="1.5" />
                <circle cx="200" cy="171" r="4.5" fill="#FFFFFF" fillOpacity="0.6" />

                {/* Main 3D Rounded Logic Block */}
                <rect
                  x="36"
                  y="36"
                  width="154"
                  height="154"
                  rx="42"
                  fill="url(#cubeFront)"
                  stroke="#D7E2EA"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                <rect x="38" y="38" width="150" height="150" rx="40" fill="url(#cubeGloss)" />

                {/* 3D Extruded Depth for { ; } */}
                <path
                  d="M96 80 C83 80 80 86 80 96 L80 105 C80 112 73 116 66 116 C73 116 80 120 80 127 L80 136 C80 146 83 152 96 152"
                  stroke="#17237A"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M138 80 C151 80 154 86 154 96 L154 105 C154 112 161 116 168 116 C161 116 154 120 154 127 L154 136 C154 146 151 152 138 152"
                  stroke="#17237A"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 3D Extruded Front Curly Braces { } */}
                <path
                  d="M92 76 C79 76 76 82 76 92 L76 101 C76 108 69 112 62 112 C69 112 76 116 76 123 L76 132 C76 142 79 148 92 148"
                  stroke="url(#braceSilver)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M134 76 C147 76 150 82 150 92 L150 101 C150 108 157 112 164 112 C157 112 150 116 150 123 L150 132 C150 142 147 148 134 148"
                  stroke="url(#braceSilver)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Center Semicolon ; Code Token */}
                <circle cx="113" cy="101" r="6.5" fill="#7C93FF" />
                <path
                  d="M115 120 C115 127 110 132 106 135"
                  stroke="#7C93FF"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>
        </FadeIn>
      </div>

      {/* 3. Top-right: 3D Game Console Controller Object (replaces Block/Lego) */}
      <div
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-auto z-10 w-[130px] sm:w-[175px] md:w-[225px]"
        aria-hidden="true"
      >
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <div
            className="w-full h-auto drop-shadow-[0_22px_36px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:scale-105 hover:rotate-3"
          >
            <svg
              viewBox="0 0 260 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible"
            >
              <defs>
                <linearGradient id="padDepth" x1="30" y1="45" x2="230" y2="195" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E2B7A" />
                  <stop offset="50%" stopColor="#121A4A" />
                  <stop offset="100%" stopColor="#080B20" />
                </linearGradient>
                <linearGradient id="padBody" x1="35" y1="30" x2="220" y2="185" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C93FF" />
                  <stop offset="42%" stopColor="#3D5AFE" />
                  <stop offset="80%" stopColor="#2A3FD1" />
                  <stop offset="100%" stopColor="#17237A" />
                </linearGradient>
                <linearGradient id="padBumper" x1="60" y1="25" x2="200" y2="55" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D7E2EA" />
                  <stop offset="50%" stopColor="#BBCCD7" />
                  <stop offset="100%" stopColor="#646973" />
                </linearGradient>
                <linearGradient id="dpadGrad" x1="65" y1="80" x2="110" y2="125" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#BBCCD7" />
                </linearGradient>
                <linearGradient id="stickWell" x1="90" y1="115" x2="165" y2="155" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1A2456" />
                  <stop offset="100%" stopColor="#0B0F26" />
                </linearGradient>
                <radialGradient id="padSpecular" cx="0.3" cy="0.2" r="0.65">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#7C93FF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g transform="rotate(12 130 110)">
                {/* Left & Right Shoulder Triggers / Bumpers */}
                <rect x="54" y="34" width="46" height="22" rx="10" fill="url(#padBumper)" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
                <rect x="160" y="34" width="46" height="22" rx="10" fill="url(#padBumper)" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />

                {/* 3D Extruded Controller Back Shadow */}
                <path
                  d="M66 56 H194 C216 56 232 74 236 100 L242 146 C245 170 225 188 203 184 C188 181 178 166 168 154 H92 C82 166 72 181 57 184 C35 188 15 170 18 146 L24 100 C28 74 44 56 66 56 Z"
                  fill="url(#padDepth)"
                  transform="translate(8, 12)"
                />

                {/* 3D Sculpted Controller Front Shell */}
                <path
                  d="M66 56 H194 C216 56 232 74 236 100 L242 146 C245 170 225 188 203 184 C188 181 178 166 168 154 H92 C82 166 72 181 57 184 C35 188 15 170 18 146 L24 100 C28 74 44 56 66 56 Z"
                  fill="url(#padBody)"
                  stroke="#D7E2EA"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />

                {/* Glossy Studio Highlight Overlay */}
                <path
                  d="M66 56 H194 C216 56 232 74 236 100 L242 146 C245 170 225 188 203 184 C188 181 178 166 168 154 H92 C82 166 72 181 57 184 C35 188 15 170 18 146 L24 100 C28 74 44 56 66 56 Z"
                  fill="url(#padSpecular)"
                />

                {/* Center Touchpad / Console Status Light Bar */}
                <rect x="106" y="64" width="48" height="24" rx="8" fill="#101738" stroke="#7C93FF" strokeOpacity="0.4" strokeWidth="1.5" />
                <rect x="116" y="69" width="28" height="4" rx="2" fill="#7C93FF" />

                {/* 3D D-Pad (Left Side) */}
                <g transform="translate(3, 3)">
                  <rect x="68" y="82" width="16" height="44" rx="5" fill="#141C42" />
                  <rect x="54" y="96" width="44" height="16" rx="5" fill="#141C42" />
                </g>
                <rect x="68" y="82" width="16" height="44" rx="5" fill="url(#dpadGrad)" />
                <rect x="54" y="96" width="44" height="16" rx="5" fill="url(#dpadGrad)" />
                <circle cx="76" cy="104" r="4.5" fill="#1E2B7A" fillOpacity="0.45" />

                {/* 3D Glossy Action Buttons (Right Side: #7C93FF Light Blue, #3D5AFE Electric Blue, #BBCCD7 Silver) */}
                {/* Top (Light Blue #7C93FF) */}
                <circle cx="186" cy="85" r="9.5" fill="#141C42" transform="translate(2, 3)" />
                <circle cx="186" cy="85" r="9.5" fill="#7C93FF" />
                <circle cx="183" cy="82" r="3" fill="#FFFFFF" fillOpacity="0.75" />

                {/* Right (Silver #BBCCD7) */}
                <circle cx="204" cy="103" r="9.5" fill="#141C42" transform="translate(2, 3)" />
                <circle cx="204" cy="103" r="9.5" fill="#BBCCD7" />
                <circle cx="201" cy="100" r="3" fill="#FFFFFF" fillOpacity="0.75" />

                {/* Bottom (Crisp White/Silver #D7E2EA) */}
                <circle cx="186" cy="121" r="9.5" fill="#141C42" transform="translate(2, 3)" />
                <circle cx="186" cy="121" r="9.5" fill="#D7E2EA" />
                <circle cx="183" cy="118" r="3" fill="#FFFFFF" fillOpacity="0.8" />

                {/* Left (Electric Blue #3D5AFE) */}
                <circle cx="168" cy="103" r="9.5" fill="#141C42" transform="translate(2, 3)" />
                <circle cx="168" cy="103" r="9.5" fill="#3D5AFE" stroke="#D7E2EA" strokeOpacity="0.5" strokeWidth="1" />
                <circle cx="165" cy="100" r="3" fill="#FFFFFF" fillOpacity="0.75" />

                {/* Dual 3D Analog Thumbsticks */}
                <circle cx="104" cy="134" r="16" fill="url(#stickWell)" stroke="#7C93FF" strokeOpacity="0.45" strokeWidth="2" />
                <circle cx="102" cy="131" r="11" fill="#2A3FD1" stroke="#D7E2EA" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="99" cy="128" r="3.5" fill="#FFFFFF" fillOpacity="0.5" />

                <circle cx="156" cy="134" r="16" fill="url(#stickWell)" stroke="#7C93FF" strokeOpacity="0.45" strokeWidth="2" />
                <circle cx="154" cy="131" r="11" fill="#2A3FD1" stroke="#D7E2EA" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx="151" cy="128" r="3.5" fill="#FFFFFF" fillOpacity="0.5" />
              </g>
            </svg>
          </div>
        </FadeIn>
      </div>

      {/* 4. Bottom-right: 3D phone (Flutter / mobile) */}
      <div
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-auto z-10 w-[130px] sm:w-[170px] md:w-[220px]"
        aria-hidden="true"
      >
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <div className="w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:scale-105 hover:-rotate-3">
            <svg
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="phoneDepth" x1="60" y1="20" x2="190" y2="225" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E2B7A" />
                  <stop offset="50%" stopColor="#121A4A" />
                  <stop offset="100%" stopColor="#080B20" />
                </linearGradient>
                <linearGradient id="phoneBody" x1="55" y1="15" x2="180" y2="215" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C93FF" />
                  <stop offset="42%" stopColor="#3D5AFE" />
                  <stop offset="80%" stopColor="#2A3FD1" />
                  <stop offset="100%" stopColor="#17237A" />
                </linearGradient>
                <linearGradient id="phoneScreen" x1="75" y1="40" x2="165" y2="190" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#141829" />
                  <stop offset="100%" stopColor="#0A0C14" />
                </linearGradient>
                <linearGradient id="phoneTile" x1="80" y1="60" x2="160" y2="170" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#D7E2EA" />
                  <stop offset="100%" stopColor="#BBCCD7" />
                </linearGradient>
                <radialGradient id="phoneGloss" cx="0.28" cy="0.18" r="0.7">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                  <stop offset="50%" stopColor="#7C93FF" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g transform="rotate(-10 120 120)">
                <rect x="72" y="26" width="108" height="196" rx="28" fill="url(#phoneDepth)" />
                <rect x="62" y="16" width="108" height="196" rx="28" fill="url(#phoneBody)" stroke="#D7E2EA" strokeOpacity="0.45" strokeWidth="2.5" />
                <rect x="64" y="18" width="104" height="192" rx="26" fill="url(#phoneGloss)" />
                <rect x="72" y="32" width="88" height="164" rx="18" fill="url(#phoneScreen)" stroke="#7C93FF" strokeOpacity="0.35" strokeWidth="2" />
                <rect x="102" y="38" width="28" height="6" rx="3" fill="#1E2B7A" />

                <rect x="82" y="56" width="30" height="30" rx="9" fill="url(#phoneTile)" />
                <rect x="120" y="56" width="30" height="30" rx="9" fill="#3D5AFE" />
                <rect x="82" y="94" width="30" height="30" rx="9" fill="#7C93FF" />
                <rect x="120" y="94" width="30" height="30" rx="9" fill="url(#phoneTile)" />
                <rect x="82" y="134" width="68" height="10" rx="5" fill="#7C93FF" fillOpacity="0.8" />
                <rect x="82" y="152" width="46" height="10" rx="5" fill="#BBCCD7" fillOpacity="0.55" />
                <rect x="104" y="182" width="24" height="5" rx="2.5" fill="#D7E2EA" fillOpacity="0.6" />

                <circle cx="88" cy="62" r="3" fill="#FFFFFF" fillOpacity="0.8" />
                <circle cx="126" cy="100" r="3" fill="#FFFFFF" fillOpacity="0.8" />
              </g>
            </svg>
          </div>
        </FadeIn>
      </div>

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
