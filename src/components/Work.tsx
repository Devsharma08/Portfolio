import type { CSSProperties } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ExternalLink, Github, Radio, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { getTechnologyIcon, getTechnologyIconColor } from '../utils/technologyIcons';
import ScrollSection from './ScrollSection';

type WorkItem = {
  name: string;
  desc: string;
  fullDesc: string;
  stack: { label: string; items: string[] }[];
  github: string;
  color: string;
  status: 'live' | 'beta' | 'wip';
  date?: string;
  image?: string;
  demo?: string;
  featured?: boolean;
  highlightTag?: string;
};

const sceneVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

export default function Work() {
  const { projects, uiSamples } = PORTFOLIO_DATA;
  const items = [
    ...projects.filter((project) => project.featured),
    ...projects.filter((project) => !project.featured),
    ...uiSamples,
  ];

  return (
    <ScrollSection
      id="work"
      className="work-section"
      bodyClassName="work-body-screen"
      dockHeader={false}
      number="02"
      label="Work"
      title="Build log"
      description="Scroll through the work, or jump straight to the next section."
      coverAction={
        <a className="project-skip-link section-title-skip-link" href="#stack">
          Skip to Stack <ArrowDown size={14} aria-hidden="true" />
        </a>
      }
    >
      <div className="project-log">
        {items.map((project, index) => (
          <WorkCard
            key={project.name}
            project={project}
            index={index}
            total={items.length}
          />
        ))}
      </div>
    </ScrollSection>
  );
}

function WorkCard({ project, index, total }: { project: WorkItem; index: number; total: number }) {
  const reduceMotion = useReducedMotion() ?? false;
  const technologies = Array.from(new Set(project.stack.flatMap((group) => group.items)));
  const projectNumber = String(index + 1).padStart(2, '0');
  const stageVariants: Variants = {
    hidden: reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: reduceMotion ? 0 : 0.48, ease: 'easeOut' },
    },
  };
  const titleVariants: Variants = {
    hidden: reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reduceMotion ? 0 : 0.42, ease: 'easeOut' },
    },
  };
  const statusVariants: Variants = {
    hidden: reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reduceMotion ? 0 : 0.38, ease: 'easeOut' },
    },
  };
  const descriptionVariants: Variants = {
    hidden: reduceMotion ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 16, scale: 0.99 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: reduceMotion ? 0 : 0.46, ease: 'easeOut' },
    },
  };
  const toolsVariants: Variants = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' },
    },
  };
  const counterVariants: Variants = {
    hidden: { opacity: reduceMotion ? 1 : 0 },
    visible: { opacity: 1, transition: { duration: reduceMotion ? 0 : 0.3 } },
  };
  const stageStyle = {
    '--project-color': project.color,
    zIndex: index + 1,
  } as CSSProperties;
  const nextProject = index < total - 1
    ? `#project-${String(index + 2).padStart(2, '0')}`
    : '#stack';

  return (
    <motion.article
      className="project-scene"
      variants={sceneVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.12 }}
    >
      <motion.div
        id={`project-${projectNumber}`}
        className="project-stage"
        style={stageStyle}
        variants={stageVariants}
      >
        <div className="project-image" aria-hidden="true">
          {project.image ? (
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="project-image-source"
            />
          ) : (
            <div className="project-image-fallback">
              <span className="project-image-orbit" />
              <span className="project-image-mark">
                {project.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toUpperCase()}
              </span>
              <span className="project-image-caption">PROJECT VISUAL // FIELD RECORD</span>
            </div>
          )}
        </div>

        <div className="project-frame" aria-hidden="true" />
        <motion.header className="project-heading" variants={titleVariants}>
          <span className="project-kicker"><Sparkles size={12} aria-hidden="true" /> QUEST {projectNumber}</span>
          <h3>{project.name}</h3>
          <span className="project-date">{project.date ?? 'DATE UNLISTED'}</span>
        </motion.header>

        <motion.div className="project-status" variants={statusVariants}>
          <span className={`project-status-dot ${project.status}`} />
          <span>{project.status}</span>
          {project.featured && <span className="project-featured">{project.highlightTag ?? 'FEATURED'}</span>}
        </motion.div>

        <motion.div className="project-description" variants={descriptionVariants}>
          <div className="project-description-label">
            <Radio size={13} aria-hidden="true" />
            <span>MISSION BRIEF</span>
            <span className="project-description-rule" />
          </div>
          <p>{project.fullDesc}</p>
          <div className="project-links">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
              <Github size={15} aria-hidden="true" />
              Source code
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary">
                <ExternalLink size={14} aria-hidden="true" />
                Play demo
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="project-navigation-links">
            <a href={nextProject}>
              {index < total - 1 ? 'Next project' : 'Continue to Stack'}
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            {index < total - 1 && <a href="#stack">Skip to Stack</a>}
          </div>
        </motion.div>

        <motion.footer className="project-loadout" variants={toolsVariants}>
          <div className="project-loadout-heading">
            <span>LOADOUT / TECH</span>
            <span>{technologies.length} ITEMS</span>
          </div>
          <div className="project-technologies">
            {technologies.map((technology) => {
              const Icon = getTechnologyIcon(technology);
              return (
                <span className="project-tech" key={technology}>
                  <Icon
                    size={15}
                    style={{ color: getTechnologyIconColor(technology) ?? project.color }}
                    aria-hidden="true"
                  />
                  {technology}
                </span>
              );
            })}
          </div>
        </motion.footer>

        <motion.span
          className="project-counter"
          variants={counterVariants}
          aria-label={`Project ${index + 1} of ${total}`}
        >
          {projectNumber}<span> / {String(total).padStart(2, '0')}</span>
        </motion.span>
      </motion.div>
    </motion.article>
  );
}
