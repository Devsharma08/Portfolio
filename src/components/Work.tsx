import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, FileSearch, Github, X } from 'lucide-react';
import { PIPELINE_PROJECT, PORTFOLIO_DATA, PROJECTS_TO_DISPLAY, type Project } from '../data';
import ScrollSection from './ScrollSection';
import SpotlightCard from './SpotlightCard';
import LoopVideo from './LoopVideo';
import BrowserFrame from './BrowserFrame';

const PROJECT_ORDER = [...PROJECTS_TO_DISPLAY];

export default function Work() {
  const items = PORTFOLIO_DATA.projects
    .filter((project) => PROJECTS_TO_DISPLAY.has(project.name))
    .sort((a, b) => PROJECT_ORDER.indexOf(a.name) - PROJECT_ORDER.indexOf(b.name));
  const pipeline = PORTFOLIO_DATA.projects.find((project) => project.name === PIPELINE_PROJECT) ?? null;
  const moreBuilds = PORTFOLIO_DATA.projects.filter(
    (project) => !PROJECTS_TO_DISPLAY.has(project.name) && project.name !== PIPELINE_PROJECT
  );
  const allProjects = PORTFOLIO_DATA.projects;

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [drawerBlocking, setDrawerBlocking] = useState(false);
  const historyEntryPushed = useRef(false);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const getProjectFromHash = () => {
    const slug = window.location.hash.match(/^#work\/([a-z0-9-]+)$/i)?.[1];
    return allProjects.find((project) => slugify(project.name) === slug) ?? null;
  };

  useEffect(() => {
    const syncHash = () => {
      const project = getProjectFromHash();
      setSelectedProject(project);
      if (project) setDrawerBlocking(true);
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    const app = document.querySelector<HTMLElement>('.app-root');
    const previousOverflow = document.body.style.overflow;
    if (drawerBlocking) {
      if (app) app.inert = true;
      document.body.style.overflow = 'hidden';
    } else {
      if (app) app.inert = false;
      document.body.style.overflow = previousOverflow;
    }
    return () => {
      if (app) app.inert = false;
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerBlocking]);

  const openProject = (project: Project, trigger?: HTMLElement) => {
    restoreFocus.current = trigger ?? document.activeElement as HTMLElement;
    historyEntryPushed.current = true;
    window.history.pushState({ caseStudy: slugify(project.name) }, '', `#work/${slugify(project.name)}`);
    setDrawerBlocking(true);
    setSelectedProject(project);
  };

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail;
      const project = allProjects.find((item) => slugify(item.name) === slug);
      if (project) openProject(project);
    };
    window.addEventListener('open-case-study', handleOpenEvent);
    return () => window.removeEventListener('open-case-study', handleOpenEvent);
  }, [allProjects]);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    if (historyEntryPushed.current) {
      historyEntryPushed.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, '', '#work');
    }
    requestAnimationFrame(() => restoreFocus.current?.focus());
  }, []);

  return (
    <ScrollSection
      id="work"
      className="work-section"
      number="02"
      label="Selected work"
      title={<>Systems built for <em>real</em> constraints.</>}
      description="Three lead projects where reliability, evidence, and useful product decisions matter."
    >
      <div className="project-grid">
        {items.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} total={items.length} onOpen={openProject} />
        ))}
      </div>
      {pipeline && <PipelineCard project={pipeline} onOpen={openProject} />}
      {moreBuilds.length > 0 && (
        <div className="more-builds">
          <div className="more-builds-heading">
            <h3>Also shipped</h3>
            <span>Smaller builds and experiments</span>
          </div>
          <ul>
            {moreBuilds.map((project) => (
              <li key={project.name}>
                {project.video && (
                  <div className="more-build-thumb">
                    <LoopVideo src={project.video.src} poster={project.video.poster} label={`${project.name} preview`} />
                  </div>
                )}
                <div>
                  <h4>{project.name}</h4>
                  <p>{project.outcome ?? project.desc}</p>
                </div>
                <div className="more-build-links">
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={13} aria-hidden="true" /></a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live <ArrowUpRight size={13} aria-hidden="true" /></a>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {PORTFOLIO_DATA.uiSamples.length > 0 && (
        <details className="frontend-studies">
          <summary>Frontend studies <span>({PORTFOLIO_DATA.uiSamples.length} recreations)</span></summary>
          <ul>
            {PORTFOLIO_DATA.uiSamples.map((sample) => (
              <li key={sample.name}>
                <span><strong>{sample.name}</strong><small>Frontend study: recreation of an existing site</small></span>
                <div>
                  {sample.github && <a href={sample.github} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={13} aria-hidden="true" /></a>}
                  {sample.demo && <a href={sample.demo} target="_blank" rel="noopener noreferrer">Preview <ArrowUpRight size={13} aria-hidden="true" /></a>}
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={closeProject}
        onExitComplete={() => setDrawerBlocking(false)}
      />
    </ScrollSection>
  );
}

function ProjectCard({
  project,
  index,
  total,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  onOpen: (project: Project, trigger?: HTMLElement) => void;
}) {
  const technologies = Array.from(new Set(project.stack.flatMap((group) => group.items))).slice(0, 5);
  const projectClass = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <SpotlightCard tilt className={`project-card project-card-${projectClass}`}>
      <div className="project-card-meta" aria-label={`Project ${index + 1} of ${total}`}>
        <span>{String(index + 1).padStart(2, '0')} · {project.date ?? 'Selected work'}</span>
      </div>
      <div className="project-card-media">
        {project.video ? (
          <BrowserFrame url={project.demo}>
            <LoopVideo src={project.video.src} poster={project.video.poster} label={`${project.name} interface preview`} />
          </BrowserFrame>
        ) : project.image ? (
          <picture>
            <source srcSet={project.image.webp} type="image/webp" />
            <img
              src={project.image.src}
              alt={`${project.name} interface`}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
            />
          </picture>
        ) : (
          <ResearchPipelinePreview />
        )}
      </div>

      <div className="project-card-content">
        <div className="project-card-title-row">
          <div>
            <h3>{project.name}</h3>
            {project.name === 'EGCA' &&             <span className="project-context">B.Tech minor project</span>}
          </div>
          <span className={`project-status status-${project.status}`}>
            <span className="project-status-dot" />
            {project.status === 'wip' ? 'In progress' : 'Live'}
          </span>
        </div>

        <p className="project-outcome">{project.outcome ?? project.desc}</p>

        {project.metrics && project.metrics.length > 0 && <div className="project-metrics">
          {(project.metrics ?? []).map((metric) => (
            <div className="project-metric" key={`${metric.value}-${metric.label}`}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>}
        {project.capabilities && (
          <ul className="project-capabilities" aria-label={`${project.name} capabilities`}>
            {project.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
        )}

        <div className="project-tags" aria-label={`${project.name} technologies`}>
          {technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
        </div>

        <div className="project-links">
          <button type="button" className="btn btn-ghost" onClick={(event) => onOpen(project, event.currentTarget)}>
            Case study <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github size={15} aria-hidden="true" />
              Source
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <ExternalLink size={14} aria-hidden="true" />
              Demo
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {!project.github && !project.demo && (
            <span className="project-research-note">Academic research</span>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}

function CaseStudyDrawer({
  project,
  onClose,
  onExitComplete,
}: {
  project: Project | null;
  onClose: () => void;
  onExitComplete: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => closeRef.current?.focus());
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', trapFocus);
    return () => {
      window.removeEventListener('keydown', trapFocus);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;
  const technologies = project ? Array.from(new Set(project.stack.flatMap((group) => group.items))) : [];
  return createPortal(
    <AnimatePresence onExitComplete={onExitComplete}>
      {project && (
        <m.div
          key={project.name}
          className="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <m.aside
            ref={drawerRef}
            className="case-study-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
          <header className="case-study-header">
            <div>
              <span className="eyebrow-mono">Case study · {project.date}</span>
              <h2 id="case-study-title">{project.name}</h2>
            </div>
            <button type="button" ref={closeRef} className="case-study-close" onClick={onClose} aria-label="Close case study">
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          <div className="case-study-body">
            <section>
              <h3>The problem</h3>
              <p>{project.caseStudy.problem}</p>
            </section>
            <section>
              <h3>What I built</h3>
              <ul>{project.caseStudy.built.map((line) => <li key={line}>{line}</li>)}</ul>
            </section>
            <section className="case-study-decisions">
              <h3>Key decisions</h3>
              {project.caseStudy.decisions.map((decision) => (
                <article key={decision.title}>
                  <h4>{decision.title}</h4>
                  <p><strong>Constraint:</strong> {decision.issue}</p>
                  <p><strong>Choice:</strong> {decision.choice}</p>
                </article>
              ))}
            </section>
            {project.caseStudy.next && <section><h3>Next</h3><p>{project.caseStudy.next}</p></section>}
            {project.name === 'BraceRCE' && <SandboxPolicy />}
            {project.name === PIPELINE_PROJECT && <DigestPreview />}
            <section>
              <h3>Technologies</h3>
              <ul className="case-study-tags">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            </section>
            <div className="case-study-actions">
              {project.github && <a className="btn btn-outline" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" /> Source</a>}
              {project.demo && <a className="btn btn-primary" href={project.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} aria-hidden="true" /> Live project</a>}
            </div>
          </div>
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function ResearchPipelinePreview() {
  const stages = ['PDF', 'Visual check', 'Evidence', 'Decision', 'Audit'];

  return (
    <div className="research-preview" role="img" aria-label="Five-stage evidence-governed resume screening pipeline">
      <div className="research-preview-header">
        <span><FileSearch size={16} aria-hidden="true" /> Evidence-governed assessment</span>
        <span>PDF → DECISION</span>
      </div>
      <div className="research-preview-flow">
        {stages.map((stage, index) => (
          <div className="research-preview-stage" key={stage}>
            <span>0{index + 1}</span>
            <strong>{stage}</strong>
          </div>
        ))}
      </div>
      <p>Visual verification · signed outputs · audit trail</p>
    </div>
  );
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const PIPELINE_SOURCES = ['Hacker News', 'GitHub trending', 'RSS / Atom'];
const PIPELINE_STEPS = ['Merge', 'Deduplicate', 'Categorize', 'Digest'];

function PipelineCard({ project, onOpen }: { project: Project; onOpen: (project: Project, trigger?: HTMLElement) => void }) {
  return (
    <SpotlightCard className="pipeline-card card">
      <div className="pipeline-copy">
        <span className="eyebrow-mono">Automation · {project.date}</span>
        <h3>{project.name}</h3>
        <p className="project-outcome">{project.outcome}</p>
        {project.metrics && (
          <div className="project-metrics">
            {project.metrics.map((metric) => (
              <div className="project-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className="project-links">
          <button type="button" className="btn btn-ghost" onClick={(event) => onOpen(project, event.currentTarget)}>
            Case study <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github size={15} aria-hidden="true" /> Source <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <div className="pipeline-diagram" role="img" aria-label="Hacker News, GitHub trending and RSS feeds flow through merge, deduplicate and categorize steps into one digest">
        <ul className="pipeline-sources">
          {PIPELINE_SOURCES.map((source) => <li key={source}>{source}</li>)}
        </ul>
        <ArrowRight className="pipeline-arrow" size={16} aria-hidden="true" />
        <ol className="pipeline-steps">
          {PIPELINE_STEPS.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>
    </SpotlightCard>
  );
}

const SANDBOX_POLICY_LINES = [
  ['capabilities', 'none'],
  ['filesystem', 'read-only'],
  ['limits', 'CPU · memory · time'],
  ['runtimes', 'JavaScript · Python · Java · C · C++'],
] as const;

function SandboxPolicy() {
  return (
    <section className="drawer-sandbox">
      <h3>Sandbox policy</h3>
      <dl>
        {SANDBOX_POLICY_LINES.map(([key, value]) => (
          <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p>Summary based on project details, not live output.</p>
    </section>
  );
}

interface DigestItem {
  title: string;
  url: string;
  source?: string;
  category?: string;
}

function DigestPreview() {
  const [digest, setDigest] = useState<{ updatedAt: string; items: DigestItem[] } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/digest.json', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.items) || typeof data.updatedAt !== 'string') return;
        const items = (data.items as DigestItem[])
          .filter((item) => typeof item?.title === 'string' && typeof item?.url === 'string' && item.url.startsWith('https://'))
          .slice(0, 6);
        if (items.length > 0) setDigest({ updatedAt: data.updatedAt, items });
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  if (!digest) return null;
  const updated = new Date(digest.updatedAt);
  return (
    <section className="drawer-digest">
      <h3>Latest digest</h3>
      {!Number.isNaN(updated.getTime()) && (
        <p className="drawer-digest-date">Updated {updated.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
      )}
      <ul>
        {digest.items.map((item) => (
          <li key={item.url}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
            {item.category && <small>{item.category}</small>}
          </li>
        ))}
      </ul>
    </section>
  );
}
