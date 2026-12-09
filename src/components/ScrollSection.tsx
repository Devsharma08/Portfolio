import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface ScrollSectionProps {
  id: string;
  number: string;
  label: string;
  title: string;
  description?: string;
  coverAction?: ReactNode;
  className?: string;
  bodyClassName?: string;
  dockHeader?: boolean;
  children: ReactNode;
}

export default function ScrollSection({
  id,
  number,
  label,
  title,
  description,
  coverAction,
  className = '',
  bodyClassName = '',
  dockHeader = true,
  children,
}: ScrollSectionProps) {
  const coverTrackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [bodyVisible, setBodyVisible] = useState(reduceMotion);
  const springOptions = reduceMotion
    ? { stiffness: 1000, damping: 1000, mass: 0.1 }
    : { stiffness: 72, damping: 26, mass: 0.45, restDelta: 0.001 };

  const { scrollYProgress } = useScroll({
    target: coverTrackRef,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, springOptions);
  useMotionValueEvent(progress, 'change', (latest) => {
    setBodyVisible(latest >= 0.4);
  });

  const coverY = useTransform(progress, [0, 0.52, 1], reduceMotion ? ['0vh', '0vh', '0vh'] : ['0vh', '-36vh', '-36vh']);
  const coverScale = useTransform(progress, [0, 0.52, 1], reduceMotion ? [1, 1, 1] : [1, 0.38, 0.38]);
  const coverBackdropOpacity = useTransform(
    progress,
    [0, 0.52, 1],
    reduceMotion ? [0.6, 0.6, 0.6] : [1, 0.4, 0.2]
  );
  const coverDescriptionOpacity = useTransform(progress, [0, 0.38, 0.52], reduceMotion ? [1, 1, 1] : [1, 0.45, 0]);
  const bodyOpacity = useTransform(
    progress,
    [0, 0.4, 0.72],
    reduceMotion ? [1, 1, 1] : [0, 0, 1]
  );
  const bodyScale = useTransform(progress, [0, 0.72], reduceMotion ? [1, 1] : [0.88, 1]);
  const bodyY = useTransform(progress, [0.4, 0.72], reduceMotion ? [0, 0] : [14, 0]);
  const bodyPointerEvents = useTransform(
    progress,
    [0, 0.4, 0.72],
    reduceMotion ? ['auto', 'auto', 'auto'] : ['none', 'none', 'auto']
  );

  return (
    <section
      id={id}
      className={`scroll-section viewport-section ${className}`.trim()}
      aria-labelledby={`section-title-${id}`}
    >
      <div className="section-cover-track" ref={coverTrackRef}>
        <div className="section-cover-sticky">
          <motion.div
            className="section-cover-backdrop"
            style={{ opacity: coverBackdropOpacity }}
            aria-hidden="true"
          />
          <motion.div
            className="section-cover-copy"
            style={reduceMotion ? undefined : { y: coverY, scale: coverScale }}
          >
            <div className="container">
              <div className="section-head">
                <div className="kicker">
                  <span className="num">{number}</span>
                  <span> · </span>
                  {label}
                </div>
                <h2 id={`section-title-${id}`}>{title}</h2>
                {(description || coverAction) && (
                  <motion.div className="section-cover-details" style={{ opacity: coverDescriptionOpacity }}>
                    {description && <p>{description}</p>}
                    {coverAction}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {dockHeader && (
            <motion.div
              className="section-body-screen"
              style={reduceMotion
                ? undefined
                : {
                  opacity: bodyOpacity,
                  scale: bodyScale,
                  y: bodyY,
                  pointerEvents: bodyPointerEvents,
                  visibility: bodyVisible ? 'visible' : 'hidden',
                }}
              aria-hidden={!bodyVisible}
            >
              <div className="section-body-content">{children}</div>
            </motion.div>
          )}
        </div>
      </div>
      {!dockHeader && (
        <div className={`section-after-cover ${bodyClassName}`.trim()}>
          {children}
        </div>
      )}
    </section>
  );
}
