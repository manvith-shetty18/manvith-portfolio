import { useState, useEffect, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  prefillSubject?: string;
}

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'fallback' | 'error';

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;
const CONTACT_API_URL =
  (import.meta.env.VITE_CONTACT_API_URL as string | undefined) || '/api/contact';

export function Contact({ prefillSubject }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefillSubject) {
      setMessage(`Hi Manvith, I'd like to discuss a ${prefillSubject} project.`);
    }
  }, [prefillSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const gmailDraftUrl = `${GMAIL_COMPOSE_URL}&su=${encodeURIComponent(
    prefillSubject
      ? `Portfolio Enquiry: ${prefillSubject}${name ? ` — from ${name}` : ''}`
      : `Portfolio Enquiry${name ? ` from ${name}` : ''}`
  )}&body=${encodeURIComponent(
    `${message || ''}${name || email ? `\n\n—\nName: ${name}\nEmail: ${email}` : ''}`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    if (honey) return; // Spam bot honeypot

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: prefillSubject
            ? `Portfolio Enquiry: ${prefillSubject} — from ${name.trim()}`
            : `Portfolio Enquiry from ${name.trim()}`,
          _honey: honey,
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      // If it's a 400 validation error from the server, show it to the user
      if (res.status === 400 && data?.message) {
        setStatus('error');
        setErrorMsg(data.message);
        return;
      }

      // If the Nodemailer server isn't deployed/configured here (e.g. static host 404/405 or missing .env),
      // seamlessly fall back to a pre-filled Gmail compose draft instead of showing an error.
      window.open(gmailDraftUrl, '_blank', 'noreferrer');
      setStatus('fallback');
    } catch {
      window.open(gmailDraftUrl, '_blank', 'noreferrer');
      setStatus('fallback');
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Pre-contact CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-3xl p-8 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open for opportunities
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Got something in mind?{' '}
              <span className="italic font-medium text-zinc-500 dark:text-zinc-400">
                Let&apos;s make it real.
              </span>
            </h2>
          </div>

          <a
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity shrink-0 self-start lg:self-auto"
          >
            Email via Gmail
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Split contact layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
                Contact
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
                Let&apos;s talk.
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Reach out for internship roles, full-stack collaborations, AI prototypes, or UI design work. I typically respond quickly.
              </p>
            </div>

            {/* Email card with Gmail + copy */}
            <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 min-w-0 group"
              >
                <span className="w-10 h-10 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.07] dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    Email · Opens Gmail
                  </span>
                  <span className="block text-sm font-medium text-zinc-900 dark:text-white truncate group-hover:underline">
                    {PROFILE.email}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email"
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.09] dark:hover:bg-white/[0.12] text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone card */}
            <a
              href={PROFILE.phoneHref}
              className="glass-card rounded-2xl p-4 flex items-center gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.07] dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <span className="block font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  Phone
                </span>
                <span className="block text-sm font-medium text-zinc-900 dark:text-white group-hover:underline">
                  {PROFILE.phone}
                </span>
              </div>
            </a>

            {/* Social pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-black/[0.04] dark:bg-white/[0.06] border border-black/8 dark:border-white/10 text-zinc-800 dark:text-zinc-200 hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-black/[0.04] dark:bg-white/[0.06] border border-black/8 dark:border-white/10 text-zinc-800 dark:text-zinc-200 hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </motion.div>

          {/* Right form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              {/* Hidden honeypot for spam protection */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-code text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-2xl text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-900 dark:focus:border-white/40 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-code text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-2xl text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-900 dark:focus:border-white/40 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-code text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full px-4 py-3 rounded-2xl text-sm bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-900 dark:focus:border-white/40 transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <a
                    href={gmailDraftUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium border border-black/12 dark:border-white/12 text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    Open in Gmail
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>

                {status === 'sent' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <Check className="w-4 h-4" />
                    Message sent directly to {PROFILE.email}!
                  </span>
                )}
                {status === 'fallback' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <Check className="w-4 h-4" />
                    Gmail draft opened with your message!
                  </span>
                )}
              </div>

              {status === 'error' && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-red-700 dark:text-red-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {status === 'idle' && (
                <p className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500">
                  Sends directly to {PROFILE.email} via Nodemailer
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
