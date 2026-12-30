import { motion } from 'framer-motion';
import { ArrowRight, Globe2, Heart } from 'lucide-react';
import { PROFILE, STATS } from '../data/portfolio';

interface AboutProps {
  onNavigate: (id: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
              About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight mb-6">
              Computer Science Engineer. Full-Stack &amp; AI Builder.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity cursor-pointer"
              >
                Get in Touch
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-black/15 dark:border-white/15 text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right stats & meta card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-3xl p-5 transition-colors"
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mt-1">
                    {stat.label}
                  </p>
                  <p className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500 mt-0.5">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-3xl p-5 space-y-4">
              <div>
                <p className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-2">
                  <Globe2 className="w-3.5 h-3.5" />
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-1 rounded-xl text-xs bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.06]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-black/8 dark:border-white/8">
                <p className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400 mb-2">
                  <Heart className="w-3.5 h-3.5" />
                  Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-2.5 py-1 rounded-xl text-xs bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.06]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
