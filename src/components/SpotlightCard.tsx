import type { ReactNode } from 'react';
import { m } from 'framer-motion';

interface SpotlightCardProps {
  className?: string;
  children: ReactNode;
}

/** Card shell with the reveal animation. Hover styling lives in CSS (corner brackets + lift). */
export default function SpotlightCard({ className = '', children }: SpotlightCardProps) {
  return (
    <m.article
      className={`spot-card ${className}`.trim()}
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </m.article>
  );
}
