import React, { useEffect, useRef, useState } from 'react';
import { ContactButton } from './ContactButton';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import { SITE } from '../config/site';

interface FooterProps {
  onContactClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(SITE.email);
    if (!ok) return;
    setCopiedEmail(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer id="contact" className="relative w-full bg-[#0C0C0C] text-[#D7E2EA] pt-20 pb-16 px-6 sm:px-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        {/* Main CTA */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-[#7C93FF] block mb-3">
              Open to opportunities
            </span>
            <h2 className="hero-heading text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
              Looking for an internship
            </h2>
            <p className="text-[#D7E2EA]/60 max-w-lg font-light text-sm sm:text-base mt-4 leading-relaxed">
              I&apos;m looking for software engineering internships in backend, full-stack or mobile development. I&apos;m also happy to join indie game projects.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-start md:items-end gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <ContactButton onClick={onContactClick} label="Get In Touch" />
              {SITE.resumeUrl && (
                <ContactButton label="Resume" href={SITE.resumeUrl} target="_blank" />
              )}
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D7E2EA]/25 bg-[#121316] hover:border-[#3D5AFE] hover:bg-[#1A1C22] text-xs sm:text-sm text-[#D7E2EA] transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#7C93FF]" />
              <span className="font-light tracking-wide">{SITE.email}</span>
              <span className="h-3.5 w-[1px] bg-white/15" />
              {copiedEmail ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <Check className="w-3.5 h-3.5" />
                  Copied!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[#7C93FF] font-medium">
                  <Copy className="w-3.5 h-3.5" />
                  Copy Email
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Links & Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="text-xs uppercase tracking-widest font-medium text-white/40 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-light">
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-[#7C93FF] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('about')}
                  className="hover:text-[#7C93FF] transition-colors cursor-pointer"
                >
                  About Me
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('interests')}
                  className="hover:text-[#7C93FF] transition-colors cursor-pointer"
                >
                  Interests & Focus
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('projects')}
                  className="hover:text-[#7C93FF] transition-colors cursor-pointer"
                >
                  Featured Projects
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-medium text-white/40 mb-4">
              Socials
            </h4>
            <ul className="space-y-2.5 font-light">
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#7C93FF] transition-colors"
                >
                  Instagram <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#7C93FF] transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#7C93FF] transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-medium text-white/40 mb-4">
              Core Stack
            </h4>
            <ul className="space-y-2.5 font-light text-[#D7E2EA]/70">
              <li>Java & Python</li>
              <li>React & ASP.NET</li>
              <li>Flutter & Mobile</li>
              <li>Godot Engine (Games)</li>
              <li>SQL Databases</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-medium text-white/40 mb-4">
              Education
            </h4>
            <p className="font-light text-[#D7E2EA]/90 mb-1">
              Abdullah Gül University
            </p>
            <p className="font-light text-xs text-[#D7E2EA]/60 mb-3">
              Computer Engineering
            </p>
            <p className="text-xs font-medium text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Open to Software Internships & Roles
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D7E2EA]/40 gap-4">
          <p>© {new Date().getFullYear()} Emre. Computer Engineering Student, Abdullah Gül University.</p>
        </div>
      </div>
    </footer>
  );
};
