import type { ReactNode } from 'react';

interface SectionTitleProps {
  id: string;
  number: string;
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function SectionTitle({
  id,
  number,
  label,
  title,
  description,
  children,
}: SectionTitleProps) {
  return (
    <div className="section-screen section-title-screen">
      <div className="container">
        <div className="section-head">
          <div className="kicker">
            <span className="num">{number}</span>
            <span> · </span>
            {label}
          </div>
          <h2 id={`section-title-${id}`}>{title}</h2>
          {description && <p>{description}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
