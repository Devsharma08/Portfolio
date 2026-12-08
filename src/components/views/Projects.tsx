import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, Project } from '../../data';
import { ArrowRight, Star } from 'lucide-react';

interface ProjectsProps {
  onOpenFile: (key: string) => void;
}

const statusColor: Record<string, string> = {
  live: 'var(--color-success)',
  beta: 'var(--color-warning)',
  wip: 'var(--color-muted)',
};

export default function Projects({ onOpenFile }: ProjectsProps) {
  const { projects } = PORTFOLIO_DATA;
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30, maxWidth: 900 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <Star size={20} style={{ color: 'var(--color-accent)' }} />
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text)', margin: 0 }}>
          Featured Projects
        </h1>
      </div>
      <p style={{ color: 'var(--color-text-soft)', fontSize: 15.5, lineHeight: 1.7, maxWidth: 720, margin: 0 }}>
        A selection of engineering projects I&rsquo;ve built — from AI pipelines to cloud-native developer tools.
      </p>

      {featured.length > 0 && (
        <>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)', marginBottom: 14 }}>Featured</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {featured.map((proj) => (
              <ProjectCard key={proj.name} project={proj} onClick={() => onOpenFile(`project_${proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`)} />
            ))}
          </div>
        </>
      )}

      {rest.length > 0 && (
        <>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)', marginBottom: 14, marginTop: 8 }}>All Projects</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {rest.map((proj) => (
              <ProjectCard key={proj.name} project={proj} onClick={() => onOpenFile(`project_${proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      className="card"
      style={{ padding: '22px 24px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, width: 120, height: 120, borderRadius: '0 0 0 60%', background: `${project.color}12`, pointerEvents: 'none' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: project.color }}>{project.name}</span>
          {project.featured && (
            <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '2px 8px', borderRadius: 6, background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}33` }}>
              Featured
            </span>
          )}
        </div>
        <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 6, background: `${statusColor[project.status]}10`, color: statusColor[project.status], border: `1px solid ${statusColor[project.status]}33` }}>
          {project.status}
        </span>
      </div>
      <p style={{ color: 'var(--color-text-soft)', fontSize: 14, lineHeight: 1.65, margin: 0, display: '-webkit-box', overflow: 'hidden' }}>{project.desc}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
        {project.stack.flatMap((s) => s.items).slice(0, 6).map((item) => (
          <span key={item} style={{ fontSize: 11.5, fontWeight: 600, padding: '3px 10px', borderRadius: 6, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text-soft)' }}>{item}</span>
        ))}
        {project.stack.flatMap((s) => s.items).length > 6 && (
          <span style={{ fontSize: 11.5, fontWeight: 600, padding: '3px 10px', borderRadius: 6, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-muted)' }}>…</span>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <span style={{ fontSize: 12, color: 'var(--color-text-soft)', fontWeight: 600 }}>View technical specs →</span>
        <ArrowRight size={14} style={{ color: 'var(--color-accent)' }} />
      </div>
    </motion.div>
  );
}
