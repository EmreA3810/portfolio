import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Mail, Copy, Check } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { copyTextToClipboard } from '../utils/clipboard';
import { SITE } from '../config/site';
import { useModal } from '../hooks/useModal';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [botcheck, setBotcheck] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const submitTimerRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useModal(isOpen, onClose, dialogRef);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(SITE.email);
    if (!ok) return;
    setCopiedEmail(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  /** Opens the visitor's mail app with the message filled in. Used as a fallback if sending fails. */
  const openMailApp = () => {
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio Message from ${name.trim()}` : 'Hello Emre — Portfolio Inquiry'
    );
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      '',
      message.trim(),
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: `Portfolio message from ${name.trim()}`,
          from_name: 'Portfolio contact form',
          name: name.trim(),
          ...(email.trim() ? { email: email.trim() } : {}),
          message: message.trim(),
          botcheck,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error(result?.message || 'Send failed');

      setStatus('sent');
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
      submitTimerRef.current = window.setTimeout(() => {
        onClose();
        setStatus('idle');
        setName('');
        setEmail('');
        setMessage('');
      }, 2600);
    } catch {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#121316] border-2 border-[#D7E2EA]/30 rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 md:p-10 text-[#D7E2EA] shadow-2xl z-10 outline-none max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#D7E2EA]/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close contact form"
            >
              <X className="w-6 h-6" />
            </button>

            {status === 'sent' ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-[#D7E2EA]/70 max-w-sm font-light">
                  Thanks for reaching out. I&apos;ll get back to you{email.trim() ? ' by email' : ''} as soon as I can.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <h3 id="contact-modal-title" className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
                    Let&apos;s Talk
                  </h3>
                  <p className="text-[#D7E2EA]/70 text-sm sm:text-base mt-2 font-light leading-relaxed">
                    Internship offers, project ideas, or just a hello. Your message comes straight to my inbox.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot: hidden from people, bots that tick it are rejected by Web3Forms */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                  />
                  <div>
                    <label htmlFor="contact-name" className="block text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/70 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Rivera"
                      className="w-full bg-[#1A1C22] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#3D5AFE] transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/70 mb-1.5">
                      Your Email <span className="normal-case tracking-normal text-[#D7E2EA]/40">(optional, so I can reply)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full bg-[#1A1C22] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#3D5AFE] transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/70 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, idea, or just say hi..."
                      className="w-full bg-[#1A1C22] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#3D5AFE] transition-colors text-sm resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm text-red-300 bg-red-500/10 border border-red-400/20 rounded-2xl px-4 py-3 font-light">
                      The message couldn&apos;t be sent.{' '}
                      <button type="button" onClick={openMailApp} className="underline underline-offset-2 text-white cursor-pointer">
                        Open your mail app instead
                      </button>{' '}
                      or write to {SITE.email}.
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-xs text-[#7C93FF] hover:text-white transition-colors flex items-center gap-1.5 font-light"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {SITE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide border border-[#D7E2EA]/20 bg-[#1A1C22] text-[#D7E2EA] hover:border-[#3D5AFE]/60 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-[#7C93FF]" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>
                    <ContactButton label={status === 'sending' ? 'Sending…' : 'Send Message'} type="submit" />
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
