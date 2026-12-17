import type { ReactNode } from 'react';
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
  return (
    <section
      id={id}
      className={`portfolio-section ${className}`.trim()}
      aria-labelledby={`section-title-${id}`}
    >
      <div className="container">
        <m.header
          className="section-heading"
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
