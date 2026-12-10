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
      number="01"
      label="Work"
      title="Projects, in context"
      description="The problems I set out to solve, how I approached them, and what I built."
      action={
        <a className="project-skip-link section-title-skip-link" href="#stack">
          Explore my stack <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      }
    >
      <div className="project-stories">
        {items.map((project, index) => (
          <ProjectStory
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

function ProjectStory({ project, index, total }: { project: WorkItem; index: number; total: number }) {
  const technologies = Array.from(new Set(project.stack.flatMap((group) => group.items)));
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      className="project-story"
      id={`project-${projectNumber}`}
      style={{ '--project-color': project.color } as CSSProperties}
    >
      <header className="project-story-heading">
        <div>
          <span className="project-story-kicker">
            Project {projectNumber} of {String(total).padStart(2, '0')} <span aria-hidden="true">·</span> {project.date ?? 'Selected work'}
          </span>
          <h3>{project.name}</h3>
        </div>
        <span className={`project-status status-${project.status}`}>
          <span className="project-status-dot" />
          {project.status}
        </span>
      </header>

      <div className="project-story-narrative">
        <section className="project-story-block">
          <span className="project-story-label">The problem</span>
          <p>{project.problem}</p>
        </section>
        <section className="project-story-block project-story-solution">
          <span className="project-story-label">My solution</span>
          <p>{project.fullDesc}</p>
        </section>
      </div>

      <div className="project-story-tools">
        <span className="project-story-label">Built with</span>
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
      </div>

      <figure className="project-story-preview">
        {project.image ? (
          <img src={project.image} alt={`${project.name} project preview`} loading="lazy" />
        ) : (
          <div className="project-preview-placeholder">
            <span className="project-preview-mark" aria-hidden="true">
              {project.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toUpperCase()}
            </span>
            <span>Project visuals coming soon</span>
          </div>
        )}
        <figcaption>{project.name} · {project.featured ? project.highlightTag ?? 'Featured project' : 'Project preview'}</figcaption>
      </figure>

      <footer className="project-story-actions">
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
          <Github size={15} aria-hidden="true" />
          View source
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary">
            <ExternalLink size={14} aria-hidden="true" />
            Open live demo
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </footer>
    </article>
  );
}
