import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { FileText, ChevronRight, ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

export default function Hero() {
  const { name, title, status, summary } = PORTFOLIO_DATA.profile;
  const heroRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty('--hero-pointer-x', `${(x * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--hero-pointer-y', `${(y * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--hero-drift-x', `${((x - 0.5) * 22).toFixed(1)}px`);
    event.currentTarget.style.setProperty('--hero-drift-y', `${((y - 0.5) * 16).toFixed(1)}px`);
  };

  const resetPointer = () => {
    const hero = heroRef.current;
    if (!hero) return;
    hero.style.setProperty('--hero-pointer-x', '70%');
    hero.style.setProperty('--hero-pointer-y', '42%');
    hero.style.setProperty('--hero-drift-x', '0px');
    hero.style.setProperty('--hero-drift-y', '0px');
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero reveal reveal-delay-1"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
            <div className="availability">
              <span className="availability-dot" aria-hidden="true" />
              {status}
            </div>
          </div>
          <h1 className="hero-title" aria-label={name}>
            {Array.from(name).map((letter, index) => (
              <span
                className="hero-title-letter"
                key={`${letter}-${index}`}
                style={{ animationDelay: `${index * 45}ms` }}
                aria-hidden="true"
              >
                {letter === ' ' ? '\u00a0' : letter}
              </span>
            ))}
          </h1>
          <div className="hero-role">{title}</div>
          <p className="hero-summary">
            {summary}
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              See the work <ArrowDown size={16} />
            </a>
            <a href="#contact" className="btn btn-outline btn-sm">
              Get in touch <ChevronRight size={16} />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              <FileText size={16} /> Resume
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
