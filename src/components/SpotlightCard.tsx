import type { PointerEvent, ReactNode } from 'react';
import { m, useMotionValue, useSpring } from 'framer-motion';

interface SpotlightCardProps {
  className?: string;
  /** 3D tilt that follows the pointer, with a moving glare and a lime edge light. */
  tilt?: boolean;
  children: ReactNode;
}

const reveal = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function SpotlightCard({ className = '', tilt = false, children }: SpotlightCardProps) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (!tilt || event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - y) * 7);
    rotateY.set((x - 0.5) * 9);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
    el.style.setProperty('--px', String((x - 0.5) * 2));
    el.style.setProperty('--py', String((y - 0.5) * 2));
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <m.article
      className={`spot-card ${tilt ? 'is-tilt' : ''} ${className}`.trim()}
      variants={reveal}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      onPointerMove={tilt ? handleMove : undefined}
      onPointerLeave={tilt ? handleLeave : undefined}
    >
      {children}
    </m.article>
  );
}
