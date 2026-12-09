import type { CSSProperties } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO_DATA, type Project, type UiSample } from '../data';
import { getTechnologyIcon, getTechnologyIconColor } from '../utils/technologyIcons';
import ScrollSection from './ScrollSection';

type WorkItem = Project | UiSample;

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
      number="02"
      label="Work"
      title="Selected work"
      description="A few products and experiments I’ve helped bring to life."
      action={
        <a className="project-skip-link section-title-skip-link" href="#stack">
          Explore my stack <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      }
    >
      <div className="project-grid">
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
  const technologies = Array.from(new Set(project.stack.flatMap((group) => group.items)));
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      className="project-card"
      style={{ '--project-color': project.color } as CSSProperties}
    >
      <div className="project-card-visual">
        <div className="project-image">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} project preview`}
              loading="lazy"
            />
          ) : (
            <div className="project-image-fallback">
              <span className="project-image-mark" aria-hidden="true">
                {project.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toUpperCase()}
              </span>
              <span>{project.featured ? 'Featured project' : 'Selected experiment'}</span>
            </div>
          )}
        </div>
        <span className={`project-status status-${project.status}`}>
          <span className="project-status-dot" />
          {project.status}
        </span>
        {project.featured && <span className="project-featured">{project.highlightTag ?? 'Featured'}</span>}
      </div>

      <div className="project-card-content">
        <div className="project-card-heading">
          <div>
            <span className="project-date">{project.date ?? `Project ${projectNumber}`}</span>
            <h3>{project.name}</h3>
          </div>
          <span className="project-index" aria-label={`Project ${index + 1} of ${total}`}>
            {projectNumber}
          </span>
        </div>
        <p className="project-description">{project.fullDesc}</p>
        <div className="project-technologies">
          {technologies.map((technology) => {
            const Icon = getTechnologyIcon(technology);
            return (
              <span className="project-tech" key={technology}>
                <Icon
                  size={14}
                  style={{ color: getTechnologyIconColor(technology) ?? project.color }}
                  aria-hidden="true"
                />
                {technology}
              </span>
            );
          })}
        </div>
        <div className="project-card-actions">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
            <Github size={15} aria-hidden="true" />
            Source
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary">
              <ExternalLink size={14} aria-hidden="true" />
              Live demo
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
