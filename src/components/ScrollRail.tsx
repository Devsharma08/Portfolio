import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'achievements', label: 'Activity' },
  { id: 'contact', label: 'Contact' },
];

/** Fixed right-edge progress rail with a tick per section (desktop only). */
export default function ScrollRail({ active, onSection }: { active: string; onSection: (id: string) => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="scroll-rail" aria-label="Page progress">
      <span className="scroll-rail-track" aria-hidden="true">
        <span className="scroll-rail-fill" style={{ transform: `scaleY(${progress})` }} />
      </span>
      <ul>
        {SECTIONS.map((section) => (
          <li key={section.id}>
            <button
              type="button"
              className={active === section.id ? 'on' : ''}
              onClick={() => onSection(section.id)}
              aria-current={active === section.id ? 'location' : undefined}
            >
              <span>{section.label}</span>
              <i aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
