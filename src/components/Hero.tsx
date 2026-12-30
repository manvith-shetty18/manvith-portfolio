import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [cardActive, setCardActive] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Intro & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status pill row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-2.5 mb-7"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/80 dark:bg-zinc-900/80 border border-black/10 dark:border-white/10 backdrop-blur-md text-zinc-800 dark:text-zinc-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {PROFILE.availability}
              </span>

              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono-code bg-white/70 dark:bg-zinc-900/60 border border-black/8 dark:border-white/10 text-zinc-600 dark:text-zinc-400 backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-pulse inline-flex h-full w-full rounded-full bg-sky-500" />
                </span>
                {PROFILE.institution}
              </span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-mono-code text-xs sm:text-sm tracking-[0.16em] uppercase text-zinc-500 dark:text-zinc-400 mb-3"
            >
              {PROFILE.eyebrow}
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.03] text-zinc-900 dark:text-white mb-6"
            >
              Full-Stack{' '}
              <span className="block sm:inline bg-gradient-to-r from-zinc-900 via-zinc-600 to-zinc-400 dark:from-white dark:via-zinc-300 dark:to-zinc-500 bg-clip-text text-transparent">
                Developer.
              </span>
            </motion.h1>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mb-8"
            >
              Computer Science Engineering student based in{' '}
              <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                {PROFILE.location}
              </span>
              , building scalable full-stack apps with{' '}
              <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                Java, React.js, Spring Boot &amp; MongoDB
              </span>{' '}
              — plus AI-powered developer tools and clean UI design.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-9"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-all shadow-lg shadow-black/10 dark:shadow-white/5 cursor-pointer"
              >
                View Work
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-transparent border border-black/15 dark:border-white/15 text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                Services
              </button>
            </motion.div>

            {/* Inline social links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                Email <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Interactive Grayscale-to-Color Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onMouseEnter={() => setCardActive(true)}
              onMouseLeave={() => setCardActive(false)}
              onClick={() => setCardActive((v) => !v)}
              role="button"
              tabIndex={0}
              aria-label="Toggle portrait color"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setCardActive((v) => !v);
              }}
              className="group relative w-full max-w-[360px] aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer select-none border border-black/10 dark:border-white/12 bg-zinc-900 shadow-2xl shadow-black/15 dark:shadow-black/60"
            >
              {/* Full-bleed portrait photo: grayscale by default, full color on hover/tap */}
              <img
                src="/profile.jpg"
                alt={PROFILE.fullName}
                className={`absolute inset-0 w-full h-full object-cover object-[50%_70%] transition-all duration-700 ease-out ${
                  cardActive
                    ? 'grayscale-0 contrast-105 scale-[1.03]'
                    : 'grayscale contrast-110 brightness-95 scale-100'
                }`}
              />

              {/* Subtle bottom gradient scrim for legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

              {/* Top floating location badge */}
              <div className="relative z-10 p-4 flex items-center justify-end">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono-code bg-black/45 text-zinc-100 border border-white/15 backdrop-blur-md">
                  <MapPin className="w-3 h-3" />
                  Puttur, IN
                </span>
              </div>

              {/* Bottom caption strip */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold text-white leading-tight">
                    {PROFILE.fullName}
                  </p>
                  <p className="font-mono-code text-[11px] text-zinc-300 mt-0.5">
                    Java · React · Spring Boot · AI
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono-code bg-black/45 text-zinc-200 border border-white/15 backdrop-blur-md shrink-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                      cardActive ? 'bg-emerald-400' : 'bg-zinc-400'
                    }`}
                  />
                  {cardActive ? 'color' : 'hover'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-14 flex justify-center lg:justify-start"
        >
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            scroll
          </button>
        </motion.div>
      </div>
    </section>
  );
}
