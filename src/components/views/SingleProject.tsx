import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../../data';
import { ArrowLeft, Github, Code, Layers, Globe } from 'lucide-react';

interface SingleProjectProps {
  project: Project;
  onBack: () => void;
  backLabel: string;
}

export default function SingleProject({ project, onBack, backLabel }: SingleProjectProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 900 }}>
      <button
        onClick={onBack}
        className="btn-ghost"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, width: 'fit-content', padding: 0, background: 'none', border: 'none', color: 'var(--color-text-soft)', fontSize: 13.5, fontWeight: 600 }}
      >
        <ArrowLeft size={16} /> <span>{backLabel}</span>
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        <span style={{ fontSize: 10.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: project.color }}>Project</span>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--color-text)', lineHeight: 1.1, margin: 0 }}>{project.name}</h1>
        <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 6, background: `${statusColor(project.status)}10`, color: statusColor(project.status), border: `1px solid ${statusColor(project.status)}33` }}>
          {project.status}
        </span>
      </div>

      <div className="card" style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: `${project.color}10`, filter: 'blur(64px)', pointerEvents: 'none' }} />
        <p style={{ color: 'var(--color-text-soft)', fontSize: 16.5, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>{project.desc}</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <Github size={16} /> Source Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
            <Globe size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <FullWidthCard
          title="Technical Overview"
          icon={<Code size={18} style={{ color: 'var(--color-accent)' }} />}
          color="var(--color-accent)"
        >
          <p style={{ color: 'var(--color-text-soft)', fontSize: 15.5, lineHeight: 1.85, margin: 0 }}>{project.fullDesc}</p>
        </FullWidthCard>

        <FullWidthCard title="Architecture & Tech Stack" icon={<Layers size={18} style={{ color: 'var(--color-text-soft)' }} />} color="var(--color-text-soft)">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {project.stack.map((mod) => (
              <div key={mod.label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 4, height: 20, borderRadius: 2, background: `linear-gradient(180deg, ${project.color}, ${project.color}88)` }} />
                  <span style={{ fontSize: 12.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: project.color }}>{mod.label}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingLeft: 14 }}>
                  {mod.items.map((item) => (
                    <span key={item} style={{ fontSize: 12.5, fontWeight: 600, padding: '4px 12px', borderRadius: 10, background: `${project.color}0d`, color: project.color, border: `1px solid ${project.color}33` }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FullWidthCard>

        <FullWidthCard title="Deployment & Source" icon={<Globe size={18} style={{ color: 'var(--color-text-soft)' }} />} color="var(--color-text-soft)">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 220, padding: '14px 18px', borderRadius: 10, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
              <Github size={18} style={{ color: 'var(--color-muted)' }} />
              <span style={{ color: 'var(--color-text-soft)', fontSize: 13, wordBreak: 'break-all' }}>{project.github.replace('https://', '')}</span>
            </div>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              Source Code ↗
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                Live Demo ↗
              </a>
            )}
          </div>
        </FullWidthCard>
      </section>
    </div>
  );
}

function statusColor(status: string) {
  return { live: 'var(--color-success)', beta: 'var(--color-warning)', wip: 'var(--color-muted)' }[status] || 'var(--color-muted)';
}

function FullWidthCard({ children, title, icon, color }: { children: React.ReactNode; title: string; icon: React.ReactNode; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
      style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 14 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
        {icon}
        <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: color }}>{title}</div>
      </div>
      <div style={{ height: 1, background: 'linear-gradient(90deg, var(--color-border), transparent)', width: '100%' }} />
      {children}
    </motion.div>
  );
}
