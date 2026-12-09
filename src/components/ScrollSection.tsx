import type { ReactNode } from 'react';

interface ScrollSectionProps {
  id: string;
  number: string;
  label: string;
  title: string;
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
        <header className="section-heading">
          <div className="section-eyebrow">
            <span>{number}</span>
            <span>{label}</span>
          </div>
          <h2 id={`section-title-${id}`}>{title}</h2>
          {description && <p>{description}</p>}
          {action}
        </header>
        <div className="section-content">
          {children}
        </div>
      </div>
    </section>
  );
}
