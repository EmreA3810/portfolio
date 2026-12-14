import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from './LiveProjectButton';

export interface ProjectData {
  id: string;
  number: string;
  title: string;
  category: string;
  status?: string;
  role?: string;
  tools?: string;
  col1TopImage: string;
  col1BottomImage: string;
  col2Image: string;
  liveUrl?: string;
}

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
  onSelectProject?: (project: ProjectData) => void;
}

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

  // Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] min-h-[580px] sticky flex items-start justify-center"
      style={{
        top: `calc(5rem + ${index * 28}px)`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 72 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15, margin: '0px 0px -50px 0px' }}
        transition={{
          duration: 0.85,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          scale,
        }}
        className="w-full max-w-6xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between will-change-[transform,opacity]"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6 select-none">
          {/* Left: Number, Category, Title */}
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8 flex-wrap">
            <span
              className="font-black text-[#D7E2EA] leading-none select-none tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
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
              <h3 className="font-medium uppercase text-lg sm:text-2xl md:text-3xl text-[#D7E2EA] tracking-wide">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Right: Live Project Button */}
          <LiveProjectButton
            onClick={() => onSelectProject?.(project)}
            href={project.liveUrl}
          />
        </div>

        {/* Bottom Row: Two-Column Image Grid */}
        <div
          data-cursor="View"
          onClick={() => onSelectProject?.(project)}
          className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:gap-5 w-full items-stretch cursor-pointer group"
        >
          {/* Left Column (40% width): 2 stacked images */}
          <div className="md:col-span-5 flex flex-col gap-3 sm:gap-4 md:gap-5" data-cursor="View">
            {/* Top Left Image */}
            <div
              data-cursor="View"
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18191E] border border-white/5 relative"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <img
                src={project.col1TopImage}
                alt={`${project.title} preview 1`}
                data-cursor="View"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] select-none group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Bottom Left Image */}
            <div
              data-cursor="View"
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18191E] border border-white/5 relative"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <img
                src={project.col1BottomImage}
                alt={`${project.title} preview 2`}
                data-cursor="View"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] select-none group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column (60% width): 1 tall image */}
          <div
            data-cursor="View"
            className="md:col-span-7 h-full min-h-[260px] sm:min-h-[320px] md:min-h-[auto]"
          >
            <div
              data-cursor="View"
              className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18191E] border border-white/5 relative"
            >
              <img
                src={project.col2Image}
                alt={`${project.title} main showcase`}
                data-cursor="View"
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] select-none group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
