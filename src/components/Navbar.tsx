import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Command, Moon, Sun, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  progress: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onNavigate: (id: string) => void;
}

export function Navbar({
  activeSection,
  progress,
  isDark,
  onToggleTheme,
  onOpenPalette,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Top viewport scroll-progress bar */}
      <div className="fixed top-0 inset-x-0 h-[2px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-zinc-900 dark:bg-white transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
        />
      </div>

      {/* Floating pill navbar */}
      <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-full bg-white/80 dark:bg-zinc-900/75 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.18)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.55)]"
          >
            {/* Left: Monogram + Name */}
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-display text-[11px] font-bold flex items-center justify-center tracking-tight">
                {PROFILE.monogram}
              </span>
              <span className="font-display text-sm font-semibold tracking-tight text-zinc-900 dark:text-white hidden sm:inline">
                {PROFILE.shortName}
              </span>
            </button>

            {/* Center: Nested pill tray */}
            <div className="hidden md:flex items-center gap-0.5 bg-black/[0.035] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.06] rounded-full p-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? 'text-zinc-950 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-black/[0.06] dark:border-white/10 -z-10"
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Right: Command Palette, Theme Toggle, Connect CTA */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onOpenPalette}
                title="Open command palette (Ctrl+K)"
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300 bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] border border-black/[0.06] dark:border-white/[0.08] transition-colors cursor-pointer"
              >
                <Command className="w-3 h-3" />
                <span>K</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle color theme"
                className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-300 bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] border border-black/[0.06] dark:border-white/[0.08] transition-colors cursor-pointer"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity cursor-pointer"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-300 bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] cursor-pointer"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="md:hidden mt-2 p-2 rounded-3xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-xl"
              >
                <div className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors cursor-pointer ${
                        activeSection === item.id
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="pt-1 mt-1 border-t border-black/8 dark:border-white/8 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenPalette();
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl text-xs font-mono-code bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 cursor-pointer"
                    >
                      <Command className="w-3.5 h-3.5" /> Commands
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('contact')}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-2xl text-xs font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 cursor-pointer"
                    >
                      Let&apos;s Connect <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
