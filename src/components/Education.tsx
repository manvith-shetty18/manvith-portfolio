import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';
import { COURSEWORK, EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
            Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Academic Background
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                    {edu.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.08]">
                    {edu.level}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono-code font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  <Award className="w-3.5 h-3.5" />
                  {edu.score}
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-900 dark:text-white leading-snug mb-2">
                {edu.degree}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-auto">
                {edu.institution}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Relevant Coursework bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-300">
              Relevant Coursework
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {COURSEWORK.map((course) => (
              <span
                key={course}
                className="px-3 py-1 rounded-xl text-xs bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.07]"
              >
                {course}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
