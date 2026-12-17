import { useEffect, useRef, useState } from 'react';
import { animate, m, useInView } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CalendarDays, FileText, Github, Linkedin } from 'lucide-react';
import type { CSSProperties } from 'react';
import { HERO, PORTFOLIO_DATA, PROJECTS_TO_DISPLAY } from '../data';
import LoopVideo from './LoopVideo';
import BrowserFrame from './BrowserFrame';

interface Fact {
  value: number | string;
  label: string;
}

const BOOKING_URL = 'https://cal.com/dev-sharma-cal';

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function NameLetters({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {text.split('').map((char, index) =>
        char === ' ' ? (
          <span key={index} className="hero-gap" aria-hidden="true" />
        ) : (
          <span key={index} className="hero-letter" aria-hidden="true" style={{ '--i': index } as CSSProperties}>
            {char}
          </span>
        )
      )}
    </span>
  );
}

const REEL = PORTFOLIO_DATA.projects.filter((project) => project.video && PROJECTS_TO_DISPLAY.has(project.name));

function HeroReel() {
  const [index, setIndex] = useState(0);
  const project = REEL[index];
  if (!project?.video) return null;
  const next = () => setIndex((current) => (current + 1) % REEL.length);
  const slug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  return (
    <aside className="hero-reel" aria-label="Project previews">
      <BrowserFrame url={project.demo}>
        <LoopVideo
          key={project.name}
          src={project.video.src}
          poster={project.video.poster}
          label={`${project.name} preview`}
          onDone={next}
          maxSeconds={6}
        />
      </BrowserFrame>
      <div className="hero-reel-caption">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-case-study', { detail: slug }))}
        >
          {project.name} <ArrowUpRight size={12} aria-hidden="true" />
        </button>
        <span className="hero-reel-dots" aria-hidden="true">
          {REEL.map((item, dot) => <i key={item.name} className={dot === index ? 'on' : ''} />)}
        </span>
      </div>
    </aside>
  );
}

export default function Hero() {
  const { profile, socials, certifications, education } = PORTFOLIO_DATA;
  const email = socials.find((social) => social.id === 'email');
  const github = socials.find((social) => social.id === 'github');
  const linkedin = socials.find((social) => social.id === 'linkedin');
  const activity = useActivityTotals();
  const [lead, accent, tail] = HERO.pitch;

  const graduation = education[0]?.desc.match(/(\d{4})\s*$/)?.[1];
  const facts: Fact[] = [];
  if (activity) {
    facts.push({ value: activity.contributions, label: 'GitHub contributions, last year' });
    facts.push({ value: activity.solved, label: 'problems solved' });
  }
  facts.push({ value: certifications.length, label: 'Oracle OCI certifications' });
  if (graduation) facts.push({ value: graduation, label: 'B.Tech CSE graduation' });

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
    >
      <div className="container">
        <m.div className="hero-stack" variants={heroContainer} initial="hidden" animate="show">
          <m.div className="availability" variants={heroItem}>
            <span className="availability-dot" aria-hidden="true" />
            {profile.status}
          </m.div>

          <m.h1 className="hero-name-title" id="hero-title" variants={heroItem}><NameLetters text={profile.name} /></m.h1>

          <m.p className="hero-pitch" variants={heroItem}>
            {lead}<span className="hero-highlight">{accent}</span>{tail}
          </m.p>
          <m.p className="hero-summary" variants={heroItem}>{HERO.summary}</m.p>

          <m.div className="hero-actions" variants={heroItem}>
            <a href="#work" className="btn btn-primary">
              See the work <ArrowDown size={15} aria-hidden="true" />
            </a>
            {email && <a className="hero-email-chip" href={email.href}>{email.value}</a>}
          </m.div>

          <m.ul className="hero-links" variants={heroItem} aria-label="Profiles and resume">
            {github && <li><a href={github.href} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a></li>}
            {linkedin && <li><a href={linkedin.href} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</a></li>}
            <li><a href="/resume.pdf" target="_blank" rel="noopener noreferrer"><FileText size={16} aria-hidden="true" />Resume<ArrowUpRight size={13} aria-hidden="true" /></a></li>
            <li><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"><CalendarDays size={16} aria-hidden="true" />Book a call<ArrowUpRight size={13} aria-hidden="true" /></a></li>
          </m.ul>

          <m.ul className="hero-facts" variants={heroItem} aria-label="Overview in numbers">
            {facts.map((fact) => <FactItem key={fact.label} fact={fact} />)}
          </m.ul>
          <m.div className="hero-reel-wrap" variants={heroItem}><HeroReel /></m.div>
        </m.div>
      </div>
    </section>
  );
}

function useActivityTotals(): { contributions: number; solved: number } | null {
  const [totals, setTotals] = useState<{ contributions: number; solved: number } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/activity.json', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const contributions = data?.github?.total?.lastYear;
        const solved = data?.leetcode?.totalSolved;
        if (typeof contributions === 'number' && typeof solved === 'number') setTotals({ contributions, solved });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  return totals;
}

function FactItem({ fact }: { fact: Fact }) {
  const ref = useRef<HTMLLIElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || typeof fact.value !== 'number') return;
    const target = fact.value;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => setCount(Math.round(value)),
    });
    return () => controls.stop();
  }, [isInView, fact.value]);

  return (
    <li ref={ref}>
      <strong>{typeof fact.value === 'number' ? count.toLocaleString('en-US') : fact.value}</strong>
      <span>{fact.label}</span>
    </li>
  );
}
