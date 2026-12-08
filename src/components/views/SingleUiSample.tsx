import React from 'react';
import { motion } from 'framer-motion';
import { UiSample } from '../../data';
import { ArrowLeft, Github, Code, Layers, Globe, Star, Lightbulb } from 'lucide-react';

interface SingleUiSampleProps {
  sample: UiSample;
  onBack: () => void;
  backLabel: string;
}

export default function SingleUiSample({ sample, onBack, backLabel }: SingleUiSampleProps) {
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
        <span style={{ fontSize: 10.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: sample.color }}>UI Sample</span>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--color-text)', lineHeight: 1.1, margin: 0 }}>{sample.name}</h1>
        <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 6, background: `${statusColor(sample.status)}10`, color: statusColor(sample.status), border: `1px solid ${statusColor(sample.status)}33` }}>
          {sample.status}
        </span>
      </div>

      <div className="card" style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: `${sample.color}10`, filter: 'blur(64px)', pointerEvents: 'none' }} />
        <p style={{ color: 'var(--color-text-soft)', fontSize: 16.5, lineHeight: 1.8, margin: 0, maxWidth: 760 }}>{sample.desc}</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <a
            href={sample.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <Github size={16} /> Source Code
          </a>
          <a
            href={sample.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <Globe size={16} /> Live Demo
          </a>
        </div>
      </div>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <FullWidthCard title="Technical Overview" icon={<Code size={18} style={{ color: 'var(--color-accent)' }} />} color="var(--color-accent)">
          <p style={{ color: 'var(--color-text-soft)', fontSize: 15.5, lineHeight: 1.85, margin: 0 }}>{sample.fullDesc}</p>
        </FullWidthCard>

        {sample.features && sample.features.length > 0 && (
          <FullWidthCard title="Features & Interactions" icon={<Star size={18} style={{ color: 'var(--color-text-soft)' }} />} color="var(--color-text-soft)">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sample.features.map((feat) => (
                <div key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: 'var(--color-text-soft)', lineHeight: 1.6 }}>
                  <Lightbulb size={16} style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: 2 }} />
                  {feat}
                </div>
              ))}
            </div>
          </FullWidthCard>
        )}

        <FullWidthCard title="Architecture & Tech Stack" icon={<Layers size={18} style={{ color: 'var(--color-text-soft)' }} />} color="var(--color-text-soft)">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {sample.stack.map((mod) => (
              <div key={mod.label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 4, height: 20, borderRadius: 2, background: `linear-gradient(180deg, ${sample.color}, ${sample.color}88)` }} />
                  <span style={{ fontSize: 12.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: sample.color }}>{mod.label}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingLeft: 14 }}>
                  {mod.items.map((item) => (
                    <span key={item} style={{ fontSize: 12.5, fontWeight: 600, padding: '4px 12px', borderRadius: 10, background: `${sample.color}0d`, color: sample.color, border: `1px solid ${sample.color}33` }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FullWidthCard>

        {sample.challenges && sample.challenges.length > 0 && (
          <FullWidthCard title="Engineering Challenges & Solutions" icon={<Lightbulb size={18} style={{ color: '#e5c07b' }} />} color="#e5c07b">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {sample.challenges.map((c, i) => (
                <div key={i} style={{ borderRadius: 10, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)', fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e5c07b', background: 'rgba(229,192,123,0.06)' }}>
                    {i + 1}. {c.title}
                  </div>
                  <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: '140px 1fr', gap: 10 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--color-text-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Issue</div>
                    <div style={{ fontSize: 14, color: 'var(--color-text)', lineHeight: 1.6 }}>{c.issue}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--color-text-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Solution</div>
                    <div style={{ fontSize: 14, color: 'var(--color-text-soft)', lineHeight: 1.6 }}>{c.solution}</div>
                  </div>
                </div>
              ))}
            </div>
          </FullWidthCard>
        )}

        <FullWidthCard title="Deployment & Source" icon={<Globe size={18} style={{ color: 'var(--color-text-soft)' }} />} color="var(--color-text-soft)">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 220, padding: '14px 18px', borderRadius: 10, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
              <Github size={18} style={{ color: 'var(--color-muted)' }} />
              <span style={{ color: 'var(--color-text-soft)', fontSize: 13, wordBreak: 'break-all' }}>{sample.github.replace('https://', '')}</span>
            </div>
            <a href={sample.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              Source Code ↗
            </a>
            <a href={sample.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Live Demo ↗
            </a>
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
