import { useEffect, useRef, type ReactNode } from 'react';
import { m } from 'framer-motion';

interface ScrollSectionProps {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

const REVEAL_SELECTOR = 'h3, h4, p, li, .btn, .card:not(.spot-card), .browser-frame, .xp-row, .ct-card, figure';
const REVEAL_SKIP = '[role="dialog"], [role="tooltip"], [aria-hidden="true"], .sr-only, .case-study-backdrop';
const TEXT_PARENTS = 'li, p, h3, h4, .btn';

/**
 * Gives every child block a scroll-in animation (staggered per parent),
 * so nothing in a section appears without motion.
 */
function useAutoReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const counters = new Map<Element, number>();
    const targets: HTMLElement[] = [];
    root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
      if (el.closest(REVEAL_SKIP)) return;
      const taggedAncestor = el.parentElement?.closest('[data-rv]');
      if (taggedAncestor?.matches(TEXT_PARENTS)) return;
      const parent = el.parentElement ?? root;
      const index = counters.get(parent) ?? 0;
      counters.set(parent, index + 1);
      el.dataset.rv = '';
      el.style.setProperty('--rv-i', String(Math.min(index, 7)));
      targets.push(el);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('rv-in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        delete el.dataset.rv;
        el.classList.remove('rv-in');
      });
    };
  }, [ref]);
}

export default function ScrollSection({
  id,
  number,
  label,
  title,
  description,
  action,
  className = '',
  children,
}: ScrollSectionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  useAutoReveal(contentRef);

  return (
    <section
      id={id}
      className={`portfolio-section ${className}`.trim()}
      aria-labelledby={`section-title-${id}`}
    >
      <div className="container">
        <m.header
          className="section-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <span>{number}</span>
            <span>{label}</span>
          </div>
          <h2 id={`section-title-${id}`}>{title}</h2>
          {description && <p>{description}</p>}
          {action}
        </m.header>
        <m.div
          ref={contentRef}
          className="section-content"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10% 0px' }}
          variants={{
            hidden: {},
            show: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
        >
          {children}
        </m.div>
      </div>
    </section>
  );
}
