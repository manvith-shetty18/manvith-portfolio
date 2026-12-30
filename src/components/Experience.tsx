import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
            Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Where I&apos;ve Worked
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-9 space-y-6">
          {/* Vertical timeline rail */}
          <div className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-black/12 dark:bg-white/12" />

          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node dot */}
              <span
                className={`absolute -left-[22px] sm:-left-[30px] top-7 w-3 h-3 rounded-full ring-4 ring-[#fafafa] dark:ring-[#09090b] ${
                  item.current
                    ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.75)]'
                    : 'bg-zinc-400 dark:bg-zinc-600'
                }`}
              />

              <div className="glass-card rounded-3xl p-6 sm:p-8 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Latest Internship
                      </span>
                    )}
                  </div>
                  {item.duration && (
                    <span className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500">
                      {item.duration}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-white">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 mt-1 mb-4">
                  {item.company}
                </p>

                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {item.highlights.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full font-mono-code text-[11px] bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.08]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
