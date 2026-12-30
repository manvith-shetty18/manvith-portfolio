import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  LayoutGrid,
  Play,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { TiltCard } from './TiltCard';

type ViewMode = 'grid' | 'reel';

function ProjectCard({
  project,
  onSelect,
  className = '',
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
  className?: string;
}) {
  return (
    <TiltCard
      onClick={() => onSelect(project)}
      className={`glass-card rounded-3xl p-6 sm:p-7 h-full cursor-pointer group transition-colors ${className}`}
    >
      {/* Top gradient sheen */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-zinc-500/12 to-transparent -z-0" />

      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full font-mono-code text-[11px] bg-black/[0.05] dark:bg-white/[0.07] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/10">
          {project.index}
        </span>
        <span className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {project.category}
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white group-hover:translate-x-0.5 transition-transform mb-2.5">
        {project.title}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="mt-auto pt-5 border-t border-black/8 dark:border-white/8 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg font-mono-code text-[10px] bg-black/[0.04] dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/[0.07]"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="px-2 py-1 rounded-lg font-mono-code text-[10px] text-zinc-500 dark:text-zinc-400">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono-code text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
            Details <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </TiltCard>
  );
}

export function Projects() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header + View Mode Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
              Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Things I&apos;ve Built
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.05] border border-black/8 dark:border-white/10 self-start sm:self-auto">
            {([
              { id: 'grid', label: 'Grid View', icon: LayoutGrid },
              { id: 'reel', label: 'Auto Reel', icon: Play },
            ] as const).map(({ id, label, icon: Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-white dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-view-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white -z-10"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* View Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelected}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="reel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="reel-mask overflow-hidden -mx-6 px-6 py-2"
            >
              <div className="flex w-max animate-marquee cursor-grab active:cursor-grabbing gap-6 pr-6">
                {[...PROJECTS, ...PROJECTS].map((project, idx) => (
                  <div key={`${project.id}-${idx}`} className="w-[330px] sm:w-[390px] shrink-0">
                    <ProjectCard project={project} onSelect={setSelected} />
                  </div>
                ))}
              </div>
              <p className="text-center font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500 mt-6">
                Hover to pause reel · Click any card for full details
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/12 p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/8 hover:bg-black/10 dark:hover:bg-white/15 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-4 pr-10">
                <span className="px-2.5 py-1 rounded-full font-mono-code text-[11px] bg-black/5 dark:bg-white/8 text-zinc-700 dark:text-zinc-300">
                  {selected.index}
                </span>
                <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  {selected.category}
                </span>
                {selected.role && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    {selected.role}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-4"
              >
                {selected.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                {selected.longDescription}
              </p>

              <div className="mb-6">
                <h4 className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-7">
                <h4 className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-xl font-mono-code text-xs bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.07] dark:border-white/[0.09]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-black/8 dark:border-white/10">
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity"
                >
                  <Github className="w-4 h-4" /> View on GitHub
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-black/15 dark:border-white/15 text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
