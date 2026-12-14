import React, { useEffect, useRef, useState } from 'react';

const ROW1_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
];

const ROW2_IMAGES = [
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

// Tripled sets for seamless scrolling
const TRIPLED_ROW1 = [...ROW1_IMAGES, ...ROW1_IMAGES, ...ROW1_IMAGES];
const TRIPLED_ROW2 = [...ROW2_IMAGES, ...ROW2_IMAGES, ...ROW2_IMAGES];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState<number>(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      // Scroll offset formula: (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setScrollOffset(offset);
    };

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Row 1 moves RIGHT on scroll: translateX(offset - 200)
  // We offset by an initial negative shift so row 1 has ample content on the left when translating right
  const row1Shift = -3500 + (scrollOffset - 200);

  // Row 2 moves LEFT on scroll: translateX(-(offset - 200))
  const row2Shift = -(scrollOffset - 200);

  return (
    <section
      ref={sectionRef}
      data-cursor="Drag"
      className="relative w-full overflow-hidden bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10"
    >
      <div className="flex flex-col gap-3" data-cursor="Drag">
        {/* Row 1 - Moves RIGHT */}
        <div
          data-cursor="Drag"
          className="flex gap-3 select-none"
          style={{
            transform: `translate3d(${row1Shift}px, 0, 0)`,
            willChange: 'transform',
            transition: 'transform 0.05s linear',
          }}
        >
          {TRIPLED_ROW1.map((src, idx) => (
            <div
              key={`row1-${idx}`}
              data-cursor="Drag"
              className="w-[420px] h-[270px] min-w-[420px] rounded-2xl overflow-hidden bg-[#16171B] relative shrink-0 border border-white/5 cursor-grab"
            >
              <img
                src={src}
                alt={`3D showcase ${idx + 1}`}
                data-cursor="Drag"
                className="w-full h-full object-cover rounded-2xl select-none"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  // Fallback visually if external asset is slow
                  (e.target as HTMLElement).style.opacity = '0.7';
                }}
              />
            </div>
          ))}
        </div>

        {/* Row 2 - Moves LEFT */}
        <div
          data-cursor="Drag"
          className="flex gap-3 select-none"
          style={{
            transform: `translate3d(${row2Shift}px, 0, 0)`,
            willChange: 'transform',
            transition: 'transform 0.05s linear',
          }}
        >
          {TRIPLED_ROW2.map((src, idx) => (
            <div
              key={`row2-${idx}`}
              data-cursor="Drag"
              className="w-[420px] h-[270px] min-w-[420px] rounded-2xl overflow-hidden bg-[#16171B] relative shrink-0 border border-white/5 cursor-grab"
            >
              <img
                src={src}
                alt={`3D showcase ${idx + 1}`}
                data-cursor="Drag"
                className="w-full h-full object-cover rounded-2xl select-none"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  (e.target as HTMLElement).style.opacity = '0.7';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
