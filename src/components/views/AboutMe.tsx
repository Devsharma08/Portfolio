import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data';

export default function AboutMe() {
  const { profile, education, experience } = PORTFOLIO_DATA;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 860 }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{ padding: '30px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <MonitorIcon style={{ width: 20, height: 20, color: 'var(--color-accent)' }} />
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text)', margin: 0 }}>
            About {profile.name}
          </h1>
        </div>
        <p style={{ color: 'var(--color-text-soft)', fontSize: 16.5, lineHeight: 1.75, margin: 0 }}>
          Hi, I&apos;m <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>{profile.name}</span>,{' '}
          <span style={{ fontWeight: 600 }}>full-stack engineer</span> specializing in building scalable web applications,
          designing robust REST APIs, and configuring automated DevOps workflows.
        </p>
        <p style={{ color: 'var(--color-text-soft)', fontSize: 14.5, lineHeight: 1.75, margin: 0 }}>
          {profile.summary}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
        style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <BriefcaseIcon style={{ width: 18, height: 18, color: 'var(--color-accent)' }} />
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)' }}>
            Specialized Roles
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          {profile.roles.map((role) => (
            <div
              key={role}
              className="card"
              style={{ padding: '16px 18px', border: 'none', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--color-text)', fontWeight: 600 }}
            >
              <span style={{ color: 'var(--color-muted)', fontSize: 11 }}>▸</span>
              {role}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
        style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <GraduationCapIcon style={{ width: 18, height: 18, color: 'var(--color-accent)' }} />
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)' }}>
            Education
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {education.map((edu) => (
            <div key={edu.level} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 18, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-muted)', marginBottom: 3 }}>{edu.level}</div>
                <div style={{ fontWeight: 700, color: 'var(--color-text)', fontSize: 15 }}>{edu.school}</div>
                <div style={{ color: 'var(--color-text-soft)', fontSize: 13, marginTop: 3 }}>{edu.desc}</div>
              </div>
              <div style={{ textAlign: 'right', fontSize: 15, fontWeight: 800, color: 'var(--color-accent)' }}>{edu.score}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
        style={{ padding: '26px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <AwardIcon style={{ width: 18, height: 18, color: 'var(--color-accent)' }} />
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)' }}>
            Work Experience
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {experience.map((exp) => (
            <div key={exp.company} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--color-text)', fontSize: 15 }}>{exp.company}</div>
                  <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: 13.5 }}>{exp.role}</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: 12.5, color: 'var(--color-muted)' }}>
                  <div>{exp.duration}</div>
                  <div>{exp.location}</div>
                </div>
              </div>
              <ul style={{ paddingLeft: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {exp.points.map((pt) => (
                  <li key={pt} style={{ color: 'var(--color-text-soft)', fontSize: 13.5, lineHeight: 1.6, paddingLeft: 18, position: 'relative' }}>
                    <span
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 1,
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: 'var(--color-accent)',
                      }}
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function MonitorIcon(props: { style?: React.CSSProperties; size?: number }) {
  return <svg width={props.size ?? 20} height={props.size ?? 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={props.style}><rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" /></svg>;
}
function BriefcaseIcon(props: { style?: React.CSSProperties; size?: number }) {
  return <svg width={props.size ?? 18} height={props.size ?? 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={props.style}><rect width="24" height="11" x="2" y="7" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v4a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2" /></svg>;
}
function GraduationCapIcon(props: { style?: React.CSSProperties; size?: number }) {
  return <svg width={props.size ?? 18} height={props.size ?? 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={props.style}><path d="M22 10v6M20.09 9.8l-6 6-2.16-2.16M14 15l-7 7 4-4" /></svg>;
}
function AwardIcon(props: { style?: React.CSSProperties; size?: number }) {
  return <svg width={props.size ?? 18} height={props.size ?? 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={props.style}><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>;
}
