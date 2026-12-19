import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { m } from 'framer-motion';
import { ArrowDown, CalendarDays } from 'lucide-react';
import { HERO, PORTFOLIO_DATA } from '../data';

const BOOKING_URL = 'https://cal.com/dev-sharma-cal';

const WORDS = ['secure backends', 'auditable AI', 'automation pipelines', 'sandboxed runtimes'];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Cycles through the focus words with a short slide-out / slide-in. */
function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let swap = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setLeaving(true);
      swap = window.setTimeout(() => {
        setIndex((current) => (current + 1) % WORDS.length);
        setLeaving(false);
      }, 320);
    }, 2800);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, []);

  return (
    <span className="hc-rotor" aria-hidden="true">
      <span className="hc-rotor-label">building</span>
      <span className="hc-rotor-window">
        <span key={index} className={`hc-rotor-word${leaving ? ' out' : ''}`}>{WORDS[index]}</span>
      </span>
    </span>
  );
}

/** Soft light that trails the cursor, with two parallax layers. Transform-only, one rAF loop while moving. */
function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const root = el?.parentElement;
    if (!el || !root || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const loop = () => {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      el.style.setProperty('--bx', x.toFixed(1));
      el.style.setProperty('--by', y.toFixed(1));
      el.style.setProperty('--nx', (x / root.clientWidth - 0.5).toFixed(4));
      el.style.setProperty('--ny', (y / root.clientHeight - 0.5).toFixed(4));
      frame = Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = root.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (!frame) frame = requestAnimationFrame(loop);
    };

    targetX = x = root.clientWidth / 2;
    targetY = y = root.clientHeight * 0.4;
    el.dataset.live = 'true';
    root.addEventListener('pointermove', onMove);
    return () => {
      root.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hc-backdrop" ref={ref} aria-hidden="true">
      <div className="hc-grid" />
      <div className="hc-orb hc-orb-a" />
      <div className="hc-orb hc-orb-b" />
      <div className="hc-spot" />
    </div>
  );
}

/** Small magnetic pull toward the cursor for buttons. */
function useMagnet<T extends HTMLElement>() {
  const onMove = (event: PointerEvent<T>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width - 0.5) * 10}px`);
    el.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height - 0.5) * 8}px`);
    el.style.setProperty('--sx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
  };
  const onLeave = (event: PointerEvent<T>) => {
    event.currentTarget.style.setProperty('--mx', '0px');
    event.currentTarget.style.setProperty('--my', '0px');
  };
  return { onPointerMove: onMove, onPointerLeave: onLeave };
}

export default function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const magnetPrimary = useMagnet<HTMLAnchorElement>();
  const magnetGhost = useMagnet<HTMLAnchorElement>();

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
    >
      <HeroBackdrop />
      <div className="container hc">
        <h1 className="hc-title" id="hero-title">
          <span className="sr-only">
            {profile.name}, full-stack engineer building {WORDS.join(', ')}.
          </span>
          <m.span aria-hidden="true" className="hc-line hc-muted" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            I’m {profile.name},
          </m.span>
          <m.span aria-hidden="true" className="hc-line" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}>
            Full-stack engineer
          </m.span>
          <m.span aria-hidden="true" className="hc-line" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}>
            <RotatingWord />
          </m.span>
        </h1>

        <m.p className="hc-summary" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {HERO.summary}
        </m.p>

        <m.div className="hc-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}>
          <a href="#work" className="btn hc-primary" {...magnetPrimary}>
            <span className="hc-btn-label">See the work</span>
            <ArrowDown size={16} aria-hidden="true" className="hc-btn-icon hc-arrow-down" />
          </a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn hc-ghost" {...magnetGhost}>
            <CalendarDays size={16} aria-hidden="true" className="hc-btn-icon hc-cal" />
            <span className="hc-btn-label">Book a call</span>
          </a>
        </m.div>
      </div>
    </section>
  );
}
