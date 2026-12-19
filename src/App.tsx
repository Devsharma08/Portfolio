import { useEffect, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';

import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import Stack from './components/Stack';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollRail from './components/ScrollRail';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      let currentPreference: string | null = null;
      try {
        currentPreference = localStorage.getItem('portfolio-theme');
      } catch {
        currentPreference = null;
      }
      if (currentPreference !== 'light' && currentPreference !== 'dark') {
        const nextTheme = e.matches ? 'dark' : 'light';
        setTheme(nextTheme);
        document.documentElement.dataset.theme = nextTheme;
        document.documentElement.style.colorScheme = nextTheme;
      }
    };
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  const toggleTheme = (x?: number, y?: number) => {
    const next = theme === 'light' ? 'dark' : 'light';
    const applyTheme = () => {
      setTheme(next);
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch {
        // The in-memory theme still works when storage is unavailable.
      }
    };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startViewTransition = document.startViewTransition;
    if (!startViewTransition || reducedMotion) {
      applyTheme();
      return;
    }
    document.documentElement.style.setProperty('--tx', `${x ?? window.innerWidth / 2}px`);
    document.documentElement.style.setProperty('--ty', `${y ?? window.innerHeight / 2}px`);
    document.documentElement.classList.add('theme-transition');
    const transition = startViewTransition.call(document, applyTheme);
    void transition.finished.then(
      () => document.documentElement.classList.remove('theme-transition'),
      () => document.documentElement.classList.remove('theme-transition')
    );
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    setActiveSection(id);
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.36;
      let active = 'home';
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) active = section.id;
      });
      setActiveSection(active);
    };

    let scrollFrame = 0;
    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="app-root">
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Navbar active={activeSection} theme={theme} onSection={scrollTo} onToggleTheme={toggleTheme} />

          <ScrollRail active={activeSection} onSection={scrollTo} />

          <main id="main-content">
            <Hero />
            <Experience />
            <Work />
            <Stack />
            <Achievements />
            <Contact />
          </main>

          <Footer />
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
