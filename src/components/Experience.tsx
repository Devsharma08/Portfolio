import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import ScrollSection from './ScrollSection';

export default function Experience() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <ScrollSection
      id="experience"
      number="01"
      label="Experience"
      title={<>Experience, <em>in brief</em>.</>}
      description="Two internships and a research project. Open a row for the details; the resume has the rest."
    >
      <ul className="xp-list">
        {PORTFOLIO_DATA.experience.map((item) => {
          const key = `${item.company}-${item.role}`;
          const expanded = openKey === key;
          const isResearch = item.company.includes('Candidate Assessment');
          const panelId = `xp-${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
          return (
            <li className="xp-row" key={key}>
              <button
                type="button"
                className="xp-head"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenKey(expanded ? null : key)}
              >
                <span className="xp-date">{item.duration}</span>
                <span className="xp-title">
                  <strong>{item.company}</strong>
                  <span>{item.role}</span>
                </span>
                <ChevronDown className="xp-chevron" size={18} aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {expanded && (
                  <m.div
                    id={panelId}
                    className="xp-body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <ul>
                      {item.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <div className="xp-tags" aria-label={`${item.company} technologies`}>
                      {item.stack.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
                    </div>
                    {isResearch && (
                      <a className="xp-link" href="#work/egca">See it in Work <ArrowUpRight size={14} aria-hidden="true" /></a>
                    )}
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      <a className="section-inline-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        Full details in my resume <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </ScrollSection>
  );
}
