import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'experience',
  'projects',
  'achievements',
  'skills',
  'education',
  'contact',
];

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('theme') !== 'light';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [prefillSubject, setPrefillSubject] = useState<string | undefined>();
  const [toast, setToast] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  // Sync theme with <html> class & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Lenis smooth scrolling + scroll progress
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollY / docHeight : 0);
      setShowTop(scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll-spy for navbar pill highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (id === 'home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleEnquire = useCallback(
    (serviceTitle: string) => {
      setPrefillSubject(serviceTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleNotify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <IntroSplash visible={showSplash} onFinish={() => setShowSplash(false)} />
      <AmbientBackground />

      <Navbar
        activeSection={activeSection}
        progress={progress}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenPalette={() => setPaletteOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onNavigate={handleNavigate} />
        <About onNavigate={handleNavigate} />
        <Services onEnquire={handleEnquire} />
        <Experience />
        <Projects />
        <Achievements />
        <Skills />
        <Education />
        <Contact prefillSubject={prefillSubject} />
      </main>

      <Footer showBackToTop={showTop} onNavigate={handleNavigate} />

      <CommandPalette
        open={paletteOpen}
        isDark={isDark}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        onToggleTheme={() => setIsDark((d) => !d)}
        onNotify={handleNotify}
      />

      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xl"
          >
            <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
