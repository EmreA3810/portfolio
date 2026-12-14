import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Mail, Sparkles, Copy, Check } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { EMAIL_ADDRESS, copyTextToClipboard } from '../utils/clipboard';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    void copyTextToClipboard(EMAIL_ADDRESS);
    setCopiedEmail(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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
    const mailtoUrl = `mailto:emreakdag278@gmail.com?subject=${subject}&body=${body}`;

    // Trigger native mail client addressed to emreakdag278@gmail.com
    const mailLink = document.createElement('a');
    mailLink.href = mailtoUrl;
    document.body.appendChild(mailLink);
    mailLink.click();
    document.body.removeChild(mailLink);

    setIsSubmitted(true);
    setTimeout(() => {
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
        setName('');
        setEmail('');
        setMessage('');
      }, 1800);
    }, 400);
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
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#121316] border-2 border-[#D7E2EA]/30 rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 md:p-10 text-[#D7E2EA] shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#D7E2EA]/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-6 h-6" />
            </button>

            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mb-2">
                  Opening Your Mail App!
                </h3>
                <p className="text-[#D7E2EA]/70 max-w-sm font-light">
                  Your message to <span className="text-white font-normal">{EMAIL_ADDRESS}</span> is ready to send. Thanks for reaching out!
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#7C93FF] bg-[#3D5AFE]/15 border border-[#3D5AFE]/35 px-3 py-1 rounded-full mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-[#3D5AFE]" />
                    Let&apos;s Talk
                  </div>
                  <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
                    Let&apos;s Talk
                  </h3>
                  <p className="text-[#D7E2EA]/70 text-sm sm:text-base mt-2 font-light leading-relaxed">
                    Let&apos;s talk about your next project, software collaboration, or internship opportunity—or just say hi!
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/70 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Rivera"
                      className="w-full bg-[#1A1C22] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#3D5AFE] transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/70 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full bg-[#1A1C22] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#3D5AFE] transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#D7E2EA]/70 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, idea, or just say hi..."
                      className="w-full bg-[#1A1C22] border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#3D5AFE] transition-colors text-sm resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="text-xs text-[#7C93FF] hover:text-white transition-colors flex items-center gap-1.5 font-light"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {EMAIL_ADDRESS}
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
                    <ContactButton label="Send Email" type="submit" />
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
