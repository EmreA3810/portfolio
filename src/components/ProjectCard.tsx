import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from './LiveProjectButton';

export interface ProjectData {
  id: string;
  number: string;
  title: string;
  /** Short tech line shown above the title, e.g. "React • ASP.NET Core • SQL" */
  category: string;
  status?: string;
  role?: string;
  tools?: string;
  /** 2-3 sentences: what it is, what problem it solves, what you built. */
  description?: string;
  /** Concrete bullet points: features you built, numbers, things you learned. */
  highlights?: string[];
  /** Screenshot paths under /public, e.g. '/projects/focus-app/home.webp'. Up to 3 are shown on the card. */
  images: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Text for the live link, e.g. "Google Play" or "Play on itch.io". Defaults to "Live Demo". */
  liveLabel?: string;
  /** 'phone' shows portrait screenshots side by side instead of the landscape layouts. */
  imageLayout?: 'landscape' | 'phone';
}

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
  onSelectProject?: (project: ProjectData) => void;
}

const IMAGE_FRAME =
  'w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18191E] border border-white/5 relative';
const IMAGE_CLASS =
  'w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500';

/** Shown until real screenshots are added: project number, title and stack on a soft gradient. */
const ProjectPlaceholder: React.FC<{ project: ProjectData }> = ({ project }) => (
  <div
    className={`${IMAGE_FRAME} h-full min-h-[260px] sm:min-h-[320px] md:min-h-[420px] flex flex-col items-center justify-center text-center p-8`}
    style={{
      background:
        'radial-gradient(120% 90% at 20% 10%, rgba(61,90,254,0.28) 0%, rgba(24,25,30,0) 60%), radial-gradient(90% 80% at 90% 100%, rgba(124,147,255,0.18) 0%, rgba(24,25,30,0) 60%), #121316',
    }}
  >
    <span
      className="font-black text-white/10 leading-none tracking-tighter select-none"
      style={{ fontSize: 'clamp(5rem, 14vw, 12rem)' }}
      aria-hidden="true"
    >
      {project.number}
    </span>
    <span className="mt-2 text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D7E2EA]/50">
      Screenshots coming soon
    </span>
  </div>
);

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const isPhone = project.imageLayout === 'phone';
  const images = project.images.slice(0, isPhone ? 4 : 3);
  const openDetails = () => onSelectProject?.(project);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] min-h-[580px] sticky flex items-start justify-center"
      style={{ top: `calc(5rem + ${index * 28}px)` }}
    >
      <motion.article
        initial={{ opacity: 0, y: 72 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15, margin: '0px 0px -50px 0px' }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ scale }}
        aria-labelledby={`${project.id}-title`}
        className="w-full max-w-6xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between will-change-[transform,opacity]"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8 flex-wrap">
            <span
              className="font-black text-[#D7E2EA] leading-none select-none tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
              aria-hidden="true"
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2.5 mb-0.5">
                <span className="text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/60">
                  {project.category}
                </span>
                {project.status && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-medium uppercase tracking-wider bg-[#3D5AFE]/20 text-[#7C93FF] border border-[#3D5AFE]/45">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C93FF] animate-pulse" />
                    {project.status}
                  </span>
                )}
              </div>
              <h3
                id={`${project.id}-title`}
                className="font-medium uppercase text-lg sm:text-2xl md:text-3xl text-[#D7E2EA] tracking-wide"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <LiveProjectButton
            liveUrl={project.liveUrl}
            liveLabel={project.liveLabel}
            githubUrl={project.githubUrl}
            onDetails={openDetails}
          />
        </div>

        {/* Bottom Row: preview area (opens details) */}
        <button
          type="button"
          onClick={openDetails}
          data-cursor="View"
          aria-label={`View details for ${project.title}`}
          className="block w-full text-left cursor-pointer group rounded-[40px] sm:rounded-[50px] md:rounded-[60px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7C93FF]/60"
        >
          {images.length === 0 && <ProjectPlaceholder project={project} />}

          {isPhone && images.length > 0 && (
            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden border border-white/5 flex items-center justify-center gap-3 sm:gap-5 md:gap-6 px-4 py-6 sm:py-8"
              style={{
                background:
                  'radial-gradient(90% 80% at 50% 0%, rgba(61,90,254,0.22) 0%, rgba(24,25,30,0) 65%), #121316',
              }}
            >
              {images.map((src, i) => (
                <div
                  key={src}
                  className={`${i >= 2 ? 'hidden sm:block' : ''} rounded-[22px] sm:rounded-[28px] overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2`}
                  style={{ height: 'clamp(280px, 36vw, 520px)', aspectRatio: '720 / 1471' }}
                >
                  <img src={src} alt="" className="w-full h-full object-cover select-none" loading="lazy" />
                </div>
              ))}
            </div>
          )}

          {!isPhone && images.length === 1 && (
            <div className={IMAGE_FRAME} style={{ height: 'clamp(260px, 38vw, 560px)' }}>
              <img src={images[0]} alt="" className={IMAGE_CLASS} loading="lazy" />
            </div>
          )}

          {!isPhone && images.length === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {images.map((src) => (
                <div key={src} className={IMAGE_FRAME} style={{ height: 'clamp(200px, 34vw, 520px)' }}>
                  <img src={src} alt="" className={IMAGE_CLASS} loading="lazy" />
                </div>
              ))}
            </div>
          )}

          {!isPhone && images.length === 3 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:gap-5 w-full items-stretch">
              <div className="hidden md:col-span-5 md:flex flex-col gap-3 sm:gap-4 md:gap-5">
                <div className={IMAGE_FRAME} style={{ height: 'clamp(130px, 16vw, 230px)' }}>
                  <img src={images[0]} alt="" className={IMAGE_CLASS} loading="lazy" />
                </div>
                <div className={IMAGE_FRAME} style={{ height: 'clamp(160px, 22vw, 340px)' }}>
                  <img src={images[1]} alt="" className={IMAGE_CLASS} loading="lazy" />
                </div>
              </div>
              <div className="md:col-span-7 h-full min-h-[260px] sm:min-h-[320px] md:min-h-[auto]">
                <div className={`${IMAGE_FRAME} h-full`}>
                  <img src={images[2]} alt="" className={IMAGE_CLASS} loading="lazy" />
                </div>
              </div>
            </div>
          )}
        </button>
      </motion.article>
    </div>
  );
};
