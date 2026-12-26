import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Gen AI Engineering Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Ayush,\n\n${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t pp-border pp-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF] mb-2">
            06 / Contact
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            Have an interesting AI problem to solve?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base pp-muted leading-relaxed">
            Reach out directly via email or LinkedIn. Always happy to discuss Gen AI roles and production builds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <div className="pp-card rounded-xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-9 w-9 rounded-lg bg-[#8B35E8]/15 border border-[#8B35E8]/30 flex items-center justify-center text-[#8B35E8] dark:text-[#B46BFF] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase pp-muted">Email</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium hover:text-[#B46BFF] transition-colors truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="h-8 w-8 shrink-0 inline-flex items-center justify-center rounded-lg border pp-border hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 pp-muted" />
                )}
              </button>
            </div>

            <div className="pp-card rounded-xl p-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-[#8B35E8]/15 border border-[#8B35E8]/30 flex items-center justify-center text-[#8B35E8] dark:text-[#B46BFF] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase pp-muted">Location</div>
                <div className="text-sm font-medium">{PERSONAL_INFO.location}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pp-card rounded-lg px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pp-card rounded-lg px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="pp-card rounded-lg px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-[#8B35E8] dark:text-[#B46BFF] hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 pp-card rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium pp-muted mb-1.5">
                  Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="w-full rounded-lg border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B35E8] dark:focus:border-[#B46BFF] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium pp-muted mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-lg border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B35E8] dark:focus:border-[#B46BFF] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium pp-muted mb-1.5">
                Message *
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or AI challenge..."
                className="w-full rounded-lg border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8B35E8] dark:focus:border-[#B46BFF] transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B35E8] text-white text-sm font-medium hover:bg-[#7A2BD1] transition-colors"
              >
                Send Message
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {submitted ? (
                <span className="text-xs text-[#16A34A] dark:text-[#4ADE80]">
                  Opening your email client with the draft.
                </span>
              ) : (
                <span className="text-xs pp-muted">Opens your default email client</span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
