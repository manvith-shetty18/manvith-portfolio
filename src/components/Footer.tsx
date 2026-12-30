import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  showBackToTop: boolean;
  onNavigate: (id: string) => void;
}

export function Footer({ showBackToTop, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-black/8 dark:border-white/8 pt-10 pb-24 sm:pb-10 px-6">
        <div className="max-w-6xl mx-auto sm:pr-16 xl:pr-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-sm font-semibold text-zinc-900 dark:text-white hover:opacity-80 transition-opacity cursor-pointer"
          >
            {PROFILE.fullName}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-600 dark:text-zinc-400">
            {(['about', 'services', 'experience', 'projects', 'skills'] as const).map(
              (id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  className="capitalize hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {id}
                </button>
              )
            )}
          </div>

          <p className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-500">
            © {year} {PROFILE.shortName}
          </p>
        </div>
      </footer>

      {/* Floating Back-to-Top button */}
      <button
        type="button"
        onClick={() => onNavigate('home')}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full flex items-center justify-center bg-white/85 dark:bg-zinc-900/85 backdrop-blur-xl border border-black/10 dark:border-white/12 text-zinc-900 dark:text-white shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  );
}
