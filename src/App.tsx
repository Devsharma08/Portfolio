import { useEffect, useState } from 'react';

// Sections
import Hero from './components/Hero';
import Experience from './components/Experience';
import Work from './components/Work';
import Stack from './components/Stack';
import Activity from './components/Activity';
import Education from './components/Education';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const stored = localStorage.getItem('portfolio-theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = stored === 'dark' || stored === 'light' ? stored : systemTheme;
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
    document.documentElement.style.colorScheme = initialTheme;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      const currentPreference = localStorage.getItem('portfolio-theme');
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

  const toggleTheme = () => {
    const next: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('portfolio-theme', next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    const sectionHeadings = Array.from(document.querySelectorAll<HTMLElement>('.section-head'));

    const updateSectionHeadings = () => {
      sectionHeadings.forEach((heading) => {
        const bounds = heading.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height))
        );
        let offset = 0;
        let opacity = 1;

        if (progress < 0.16) {
          const entryProgress = progress / 0.16;
          offset = -110 * (1 - entryProgress);
          opacity = entryProgress;
        } else if (progress > 0.78) {
          const exitProgress = (progress - 0.78) / 0.22;
          offset = 110 * exitProgress;
          opacity = 1 - exitProgress;
        }

        heading.style.setProperty('--section-heading-x', `${offset}%`);
        heading.style.setProperty('--section-heading-opacity', `${opacity}`);
      });
    };

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.36;
      let active = 'home';
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) active = section.id;
      });
      setActiveSection(active);
      updateSectionHeadings();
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
      revealObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <div className="app-root">
      <div className="bg-mesh">
        <div className="bg-blob" />
        <div className="bg-blob" />
        <div className="bg-blob" />
      </div>

      <Navbar active={activeSection} theme={theme} onSection={scrollTo} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Experience />
        <Work />
        <Stack />
        <Activity />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
