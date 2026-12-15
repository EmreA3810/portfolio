import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink } from 'lucide-react';
import { ProjectData } from './ProjectCard';
import { ContactButton } from './ContactButton';
import { useModal } from '../hooks/useModal';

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
  const dialogRef = useRef<HTMLDivElement>(null);
  useModal(project !== null, onClose, dialogRef);

  return (
    <AnimatePresence>
      {project && (
      <div key={project.id} className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          tabIndex={-1}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#121316] border-2 border-[#D7E2EA]/30 rounded-[32px] sm:rounded-[48px] p-6 sm:p-8 md:p-10 text-[#D7E2EA] shadow-2xl z-10 max-h-[92vh] overflow-y-auto outline-none"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-[#D7E2EA]/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Top Information */}
          <div className="flex flex-wrap items-center gap-4 mb-6 pr-12">
            <span
              className="font-black text-[#D7E2EA] leading-none select-none tracking-tighter"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
              aria-hidden="true"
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
              <h3 id="project-modal-title" className="font-medium uppercase text-2xl sm:text-3xl text-white tracking-wide">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Description */}
          {project.description && (
            <p className="text-[#D7E2EA]/80 font-light leading-relaxed text-sm sm:text-base max-w-3xl mb-6">
              {project.description}
            </p>
          )}

          {/* Screenshots */}
          {project.images.length > 0 && (
            project.imageLayout === 'phone' ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
                {project.images.map((src, i) => (
                  <div key={src} className="rounded-[22px] overflow-hidden border border-white/10 bg-black/40">
                    <img
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className={`grid grid-cols-1 gap-4 mb-8 ${project.images.length > 1 ? 'md:grid-cols-2' : ''}`}>
                {project.images.map((src, i) => (
                  <div
                    key={src}
                    className={`rounded-[28px] overflow-hidden bg-black/40 border border-white/10 ${
                      project.images.length === 3 && i === 0 ? 'md:row-span-2' : ''
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-full max-h-[420px] object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )
          )}

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <ul className="mb-8 space-y-2 text-sm sm:text-base font-light text-[#D7E2EA]/85">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7C93FF] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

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
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7C93FF] hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  Source code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7C93FF] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  {project.liveLabel || 'Live demo'}
                </a>
              )}
            </div>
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
      )}
    </AnimatePresence>
  );
};
