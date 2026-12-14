import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import { SITE } from '../config/site';

interface FooterProps {
  onContactClick: () => void;
}

interface ContactLinkCardProps {
  href: string;
  iconSrc: string;
  label: string;
  title: string;
  text: string;
}

const ContactLinkCard: React.FC<ContactLinkCardProps> = ({ href, iconSrc, label, title, text }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="contact-card group relative flex flex-col gap-5 p-6 rounded-3xl border border-white/10 bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C93FF]"
  >
    <div className="flex items-start justify-between">
      <img src={iconSrc} alt="" aria-hidden="true" loading="lazy" draggable={false} className="h-14 w-auto transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
      <ArrowUpRight className="w-5 h-5 text-white/40 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </div>
    <div>
      <p className="text-xs uppercase tracking-widest text-white/40 mb-1.5">{label}</p>
      <p className="text-lg font-medium mb-1.5">{title}</p>
      <p className="font-light text-sm text-[#D7E2EA]/60 leading-relaxed">{text}</p>
    </div>
  </a>
);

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
        <div className="pb-14 border-b border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 text-xs font-medium text-emerald-300 mb-6">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-reduce:animate-none" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                Available for internships
              </span>
              <h2 className="hero-heading text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-[0.9]">
                Let&apos;s build
                <br />
                something.
              </h2>
              <p className="text-[#D7E2EA]/65 max-w-xl font-light text-sm sm:text-base mt-6 leading-relaxed">
                I&apos;m a {SITE.department} student at {SITE.university}, looking for a software
                engineering internship in backend, full-stack or mobile. I learn fast and I like
                shipping things that actually work. Have a role, a project or just a question?
                Write to me.
              </p>
            </div>
            <div className="hidden lg:block self-center pr-8" aria-hidden="true">
              <div className="glass-float">
                <img src="/icons/plane.webp" alt="" loading="lazy" draggable={false} className="w-[220px] h-auto -rotate-6 drop-shadow-[0_18px_30px_rgba(124,147,255,0.18)]" />
              </div>
            </div>
          </div>

          {/* Contact options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="contact-card group relative flex flex-col gap-5 p-6 rounded-3xl border border-white/10 bg-white/[0.03]">
              <div className="flex items-start justify-between">
                <img src="/icons/mail.webp" alt="" aria-hidden="true" loading="lazy" draggable={false} className="h-14 w-auto transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs text-[#D7E2EA]/80 hover:border-[#7C93FF] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40 mb-1.5">Email</p>
                <p className="font-light text-sm sm:text-base break-all">{SITE.email}</p>
              </div>
              <button
                type="button"
                onClick={onContactClick}
                className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#3D5AFE] hover:bg-[#5470FF] text-white text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C93FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
              >
                Send a message
                <Send className="w-4 h-4" />
              </button>
            </div>

            <ContactLinkCard
              href={SITE.linkedin}
              iconSrc="/icons/linkedin.webp"
              label="LinkedIn"
              title="Connect with me"
              text="My experience, education and what I'm working on now."
            />
            <ContactLinkCard
              href={SITE.github}
              iconSrc="/icons/github.webp"
              label="GitHub"
              title="Read my code"
              text="Source code for my projects, from web apps to game prototypes."
            />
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
            <p className="font-light text-xs text-[#D7E2EA]/60">
              Computer Engineering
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
