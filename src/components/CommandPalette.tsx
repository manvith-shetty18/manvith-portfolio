import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUp,
  Copy,
  ExternalLink,
  Github,
  Hash,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof Hash;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  isDark: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onToggleTheme: () => void;
  onNotify: (msg: string) => void;
}

export function CommandPalette({
  open,
  isDark,
  onClose,
  onNavigate,
  onToggleTheme,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = useMemo(
    () => [
      { id: 's-home', group: 'Sections', label: 'Home', hint: 'Top', icon: Hash, action: () => onNavigate('home') },
      { id: 's-about', group: 'Sections', label: 'About', hint: 'Bio & stats', icon: Hash, action: () => onNavigate('about') },
      { id: 's-services', group: 'Sections', label: 'Services', hint: 'What I build', icon: Hash, action: () => onNavigate('services') },
      { id: 's-experience', group: 'Sections', label: 'Experience', hint: 'Internships', icon: Hash, action: () => onNavigate('experience') },
      { id: 's-projects', group: 'Sections', label: 'Projects', hint: 'Work showcase', icon: Hash, action: () => onNavigate('projects') },
      { id: 's-achievements', group: 'Sections', label: 'Certifications & Achievements', icon: Hash, action: () => onNavigate('achievements') },
      { id: 's-skills', group: 'Sections', label: 'Skills', hint: 'Tech stack', icon: Hash, action: () => onNavigate('skills') },
      { id: 's-education', group: 'Sections', label: 'Education', hint: 'Academics', icon: Hash, action: () => onNavigate('education') },
      { id: 's-contact', group: 'Sections', label: 'Contact', hint: 'Get in touch', icon: Hash, action: () => onNavigate('contact') },
      {
        id: 'a-theme',
        group: 'Preferences',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        icon: isDark ? Sun : Moon,
        action: () => onToggleTheme(),
      },
      {
        id: 'a-copy',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            onNotify('Copied email to clipboard');
          } catch {
            onNotify(PROFILE.email);
          }
        },
      },
      {
        id: 'a-top',
        group: 'Actions',
        label: 'Scroll to Top',
        icon: ArrowUp,
        action: () => onNavigate('home'),
      },
      {
        id: 'l-github',
        group: 'Links',
        label: 'GitHub Profile',
        hint: `@${PROFILE.githubHandle}`,
        icon: Github,
        action: () => window.open(PROFILE.github, '_blank', 'noreferrer'),
      },
      {
        id: 'l-linkedin',
        group: 'Links',
        label: 'LinkedIn Profile',
        hint: PROFILE.linkedinHandle,
        icon: Linkedin,
        action: () => window.open(PROFILE.linkedin, '_blank', 'noreferrer'),
      },
      {
        id: 'l-email',
        group: 'Links',
        label: 'Send Email (Gmail)',
        hint: PROFILE.email,
        icon: Mail,
        action: () =>
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`,
            '_blank',
            'noreferrer'
          ),
      },
    ],
    [isDark, onNavigate, onToggleTheme, onNotify]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    filtered.forEach((item) => {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  let flatCursor = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-2xl border border-black/10 dark:border-white/12 shadow-2xl overflow-hidden"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-black/8 dark:border-white/8">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                className="flex-1 bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="px-2 py-0.5 rounded-md font-mono-code text-[10px] bg-black/[0.05] dark:bg-white/[0.08] text-zinc-500 dark:text-zinc-400 border border-black/8 dark:border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  No matching commands.
                </p>
              ) : (
                groups.map(([groupName, items]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-500">
                      {groupName}
                    </p>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        flatCursor += 1;
                        const idx = flatCursor;
                        const isActive = idx === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => {
                              item.action();
                              onClose();
                            }}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                                : 'text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5'
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Icon className="w-4 h-4 shrink-0 opacity-80" />
                              <span className="truncate font-medium">{item.label}</span>
                            </span>
                            {item.hint && (
                              <span
                                className={`font-mono-code text-[11px] shrink-0 flex items-center gap-1 ${
                                  isActive
                                    ? 'text-white/75 dark:text-zinc-600'
                                    : 'text-zinc-400 dark:text-zinc-500'
                                }`}
                              >
                                {item.hint}
                                {item.group === 'Links' && (
                                  <ExternalLink className="w-3 h-3" />
                                )}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
