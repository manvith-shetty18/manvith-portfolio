import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  const [selected, setSelected] = useState('All');
  const categories = ['All', ...SKILL_GROUPS.map((g) => g.category)];

  const visibleGroups =
    selected === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selected);

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
            Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Tools &amp; Technologies
          </h2>
        </motion.div>

        {/* Interactive category filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                  active
                    ? 'text-white dark:text-zinc-950 border-transparent'
                    : 'text-zinc-600 dark:text-zinc-400 border-black/10 dark:border-white/10 hover:text-zinc-900 dark:hover:text-white bg-white/50 dark:bg-zinc-900/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className={`grid gap-5 ${
            selected === 'All'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                layout
                key={group.category}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-3xl p-6 transition-colors"
              >
                <p className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-4">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/25 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
