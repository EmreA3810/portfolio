import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { ProjectData } from './ProjectCard';
import { ContactButton } from './ContactButton';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onContactClick: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onContactClick,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#121316] border-2 border-[#D7E2EA]/30 rounded-[32px] sm:rounded-[48px] p-6 sm:p-8 md:p-10 text-[#D7E2EA] shadow-2xl z-10 max-h-[92vh] overflow-y-auto"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-[#D7E2EA]/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Top Information */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span
              className="font-black text-[#D7E2EA] leading-none select-none tracking-tighter"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              {project.number}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-0.5">
                <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60">
                  {project.category}
                </span>
                {project.status && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-medium uppercase tracking-wider bg-[#3D5AFE]/20 text-[#7C93FF] border border-[#3D5AFE]/45">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C93FF] animate-pulse" />
                    {project.status}
                  </span>
                )}
              </div>
              <h3 className="font-medium uppercase text-2xl sm:text-3xl text-white tracking-wide">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Showcase Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-[28px] overflow-hidden bg-black/40 border border-white/10">
              <img
                src={project.col2Image}
                alt={project.title}
                className="w-full h-[320px] object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-[28px] overflow-hidden bg-black/40 border border-white/10">
                <img
                  src={project.col1TopImage}
                  alt={project.title}
                  className="w-full h-[152px] object-cover"
                />
              </div>
              <div className="rounded-[28px] overflow-hidden bg-black/40 border border-white/10">
                <img
                  src={project.col1BottomImage}
                  alt={project.title}
                  className="w-full h-[152px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Tools & Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 mb-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-white/50 block mb-1">
                Role
              </span>
              <span className="text-sm font-medium text-white">
                {project.role || 'Software Engineering & Development'}
              </span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-white/50 block mb-1">
                Tech Stack
              </span>
              <span className="text-sm font-medium text-white">
                {project.tools || project.category}
              </span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-white/50 block mb-1">
                Status
              </span>
              <span className="text-sm font-medium text-white">
                {project.status || 'In Progress / Active Development'}
              </span>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <button
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="inline-flex items-center gap-2 text-sm text-[#7C93FF] hover:text-white transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#3D5AFE]" />
              Want a project like this? Let&apos;s talk
            </button>
            <ContactButton
              label="Contact Emre"
              onClick={() => {
                onClose();
                onContactClick();
              }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
