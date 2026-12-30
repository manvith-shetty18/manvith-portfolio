import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  Briefcase,
  Code2,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { TiltCard } from './TiltCard';

const iconMap = {
  brain: Brain,
  'bar-chart': BarChart3,
  shield: ShieldCheck,
  briefcase: Briefcase,
  code: Code2,
  trophy: Trophy,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
            Recognition
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Certifications &amp; Achievements
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.06 }}
                className="h-full"
              >
                <TiltCard maxTilt={5} className="glass-card rounded-3xl p-6 h-full transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full font-mono-code text-[10px] uppercase tracking-[0.12em] bg-black/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.08]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-900 dark:text-white leading-snug mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    {item.issuer}
                  </p>
                  {item.date && (
                    <p className="mt-auto pt-4 font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500">
                      {item.date}
                    </p>
                  )}
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
