import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data';
import { Layers, Monitor, Terminal, Globe } from 'lucide-react';

const feature = (icon: React.ReactNode, title: string, desc: string) => (
  <div className="card" style={{ padding: '22px 24px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        background: 'var(--color-accent-glow)',
        color: 'var(--color-accent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div>
      <div style={{ fontWeight: 700, color: 'var(--color-text)', fontSize: 15, marginBottom: 4 }}>{title}</div>
      <div style={{ color: 'var(--color-text-soft)', fontSize: 13.5, lineHeight: 1.5 }}>{desc}</div>
    </div>
  </div>
);

export default function Welcome() {
  const { name, title, location, available, timezone, responseTime, summary } = PORTFOLIO_DATA.profile;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 980 }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        <h1 style={{ fontSize: 'clamp(40px, 7vw, 64px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.05em', color: 'var(--color-text)', margin: 0 }}>
          {name}<span style={{ color: 'var(--color-accent)' }}>.DEV</span>
        </h1>
        <div style={{ fontSize: 'clamp(17px, 2vw, 22px)', color: 'var(--color-accent)', fontWeight: 700 }}>{title}</div>
         <p style={{ color: 'var(--color-text-soft)', fontSize: 16, lineHeight: 1.7, maxWidth: 700, margin: '8px 0 0 0' }}>
          {summary}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="card-grid"
      >
        {feature(
          <Monitor size={20} />,
          'Full-Stack Development',
          'MERN/MEAN applications, React 19, Next.js, TypeScript, and Tailwind CSS.'
        )}
        {feature(
          <Layers size={20} />,
          'Cloud & DevOps',
          'AWS, Docker, Kubernetes, Terraform, GitHub Actions CI/CD, and Linux VPS.'
        )}
        {feature(
          <Terminal size={20} />,
          'AI & Streaming',
          'Ollama, Hugging Face, RAG pipelines, SSE token streaming, and real-time architectures.'
        )}
        {feature(
          <Globe size={20} />,
          'Open to Work',
          'Available for internships and full-time roles &nbsp;·&nbsp; Response time under 12 hours.'
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="card"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, padding: '26px 28px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)' }}>Location</div>
          <div style={{ color: 'var(--color-text)', fontWeight: 600 }}>{location}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)' }}>Timezone</div>
          <div style={{ color: 'var(--color-text)', fontWeight: 600 }}>{timezone}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)' }}>Availability</div>
          <div style={{ color: available ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 600 }}>{available ? 'Open to work' : 'Unavailable'}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-muted)' }}>Response Time</div>
          <div style={{ color: 'var(--color-text)', fontWeight: 600 }}>{responseTime}</div>
        </div>
      </motion.div>
    </div>
  );
}
