import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface IntroSplashProps {
  visible: boolean;
  onFinish: () => void;
}

export function IntroSplash({ visible, onFinish }: IntroSplashProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      onFinish();
    }, 2400);
    return () => clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={onFinish}
          role="dialog"
          aria-label="Welcome intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b] text-white px-6 cursor-pointer select-none overflow-hidden"
        >
          {/* Warm radial glow behind avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="pointer-events-none absolute w-[360px] h-[360px] rounded-full blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(245,158,11,0.22) 0%, rgba(16,185,129,0.10) 45%, transparent 72%)',
            }}
          />

          {/* Circular Namaste Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-7"
          >
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-b from-amber-300/60 via-white/25 to-white/5 shadow-[0_0_60px_-10px_rgba(245,158,11,0.45)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900">
                <img
                  src="/namaste.jpg"
                  alt="Namaste welcome"
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
            </div>

            {/* Subtle pulsing welcome dot */}
            <span className="absolute bottom-1.5 right-1.5 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-400 border-2 border-[#09090b]" />
            </span>
          </motion.div>

          {/* Greeting text */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="relative z-10 text-center"
          >
            <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-amber-300/90 mb-2">
              Namaste!
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2">
              Welcome to my portfolio
            </h1>
            <p className="font-mono-code text-xs text-zinc-400">
              {PROFILE.fullName} · Full-Stack &amp; AI Developer
            </p>
          </motion.div>

          {/* Animated progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="relative z-10 mt-8 w-40 h-[2px] rounded-full bg-white/10 overflow-hidden"
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.0, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-amber-300 via-white to-emerald-400 rounded-full"
            />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.7 }}
            className="mt-4 font-mono-code text-[10px] uppercase tracking-[0.2em] text-zinc-500"
          >
            Click anywhere to enter
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
