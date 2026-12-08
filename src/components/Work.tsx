import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

export default function Work() {
  const { projects } = PORTFOLIO_DATA;
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="reveal reveal-delay-2">
      <div className="container">
        <div className="section-head">
          <div className="kicker"><span className="num">02</span><span> · </span>Work</div>
          <h2>Things I&rsquo;ve built</h2>
          <p>Side projects and client work — each one live, most of them open source.</p>
        </div>

        {featured.length > 0 && (
          <>
            <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-muted)', marginBottom: 20 }}>Featured</div>
            <div className="card-grid">
              {featured.map((proj) => <WorkCard key={proj.name} project={proj} />)}
            </div>
          </>
        )}

        {rest.length > 0 && (
          <>
            <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-muted)', marginTop: 48, marginBottom: 20 }}>Also shipped</div>
            <div className="card-grid">
              {rest.map((proj) => <WorkCard key={proj.name} project={proj} />)}
            </div>
          </>
        )}

        {PORTFOLIO_DATA.uiSamples.length > 0 && (
          <>
            <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-muted)', marginTop: 48, marginBottom: 20 }}>UI explorations</div>
            <div className="card-grid">
              {PORTFOLIO_DATA.uiSamples.map((sample) => (
                <WorkCard key={sample.name} project={sample} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

type WorkItem = {
  name: string;
  desc: string;
  stack: { items: string[] }[];
  github: string;
  color: string;
  status: 'live' | 'beta' | 'wip';
  demo?: string;
  featured?: boolean;
};

function WorkCard({ project }: { project: WorkItem }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="work-card card"
      style={{ '--art-color': project.color } as CSSProperties}
    >
      <div className="work-art" aria-hidden="true">
        <div className="work-art-grid" />
        <span className="work-art-monogram">
          {(project.name.split(/\s+/).length > 1
            ? project.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 3)
            : project.name.slice(0, 3)).toUpperCase()}
        </span>
        <span className="work-art-caption">DEV SHARMA <span>—</span> SELECTED WORK</span>
        <span className="work-art-status">{project.status}</span>
        {project.featured && <span className="work-art-featured">FEATURED</span>}
      </div>
      <div className="work-card-body">
        <div className="work-card-heading">
          <div>
            <h3>{project.name}</h3>
            <p>{project.desc}</p>
          </div>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="work-source" aria-label={`View ${project.name} source on GitHub`} title="View source">
            <Github size={17} aria-hidden="true" />
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
        <div className="work-tags">
          {project.stack.flatMap((stack) => stack.items).slice(0, 5).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="work-demo">
            View project <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
