import React from 'react';
import { PORTFOLIO_DATA } from '../../data';
import { Mail, Linkedin, Github, Globe, CheckCircle2 } from 'lucide-react';

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Website: Globe,
  LinkedIn: Linkedin,
  Github: Github,
  Email: Mail,
};

export default function Contact() {
  const { socials, profile } = PORTFOLIO_DATA;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, maxWidth: 800 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <Mail size={20} style={{ color: 'var(--color-accent)' }} />
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text)', margin: 0 }}>
          Get in Touch
        </h1>
      </div>
      <p style={{ color: 'var(--color-text-soft)', fontSize: 15.5, lineHeight: 1.7, maxWidth: 720, margin: 0 }}>
        Have a project in mind or looking for a developer? Send me a message and let&rsquo;s build something together.
      </p>

      <div className="card" style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <CheckCircle2 size={16} style={{ color: 'var(--color-success)' }} />
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text)' }}>Connection Status</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <StatusRow label="Available" value={profile.available ? 'Open to work' : 'Unavailable'} ok={profile.available} />
          <StatusRow label="Response Time" value={profile.responseTime} ok />
          <StatusRow label="Timezone" value={profile.timezone} ok />
          <StatusRow label="Open To" value="Internships · Full-time · Collaborations" ok />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
        {socials.map((s) => {
          const Icon = SOCIAL_ICONS[s.label];
          return (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', transition: 'all 0.2s', borderLeft: `3px solid ${s.color}` }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${s.color}10`, color: s.color, flexShrink: 0 }}>
                <Icon size={18} />
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.color }}>{s.label}</div>
                <div style={{ color: 'var(--color-text-soft)', fontSize: 13.5, wordBreak: 'break-all' }}>{s.value}</div>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--color-muted)', fontWeight: 600 }}>&rarr; open</div>
            </a>
          );
        })}
      </div>

      <div className="card" style={{ padding: '28px 32px', textAlign: 'center', background: 'linear-gradient(145deg, var(--color-surface-elevated), var(--color-surface))' }}>
        <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--color-accent)', marginBottom: 10 }}>Awaiting your message</div>
        <p style={{ color: 'var(--color-text-soft)', fontSize: 15, lineHeight: 1.7, margin: 0, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
          Reach out via email or any of the channels above. I typically respond within {profile.responseTime}.
        </p>
      </div>
    </div>
  );
}

function StatusRow({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  const color = ok ? 'var(--color-success)' : 'var(--color-text-soft)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: '10px 12px', borderRadius: 8, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
      <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)' }}>{label}</div>
      <div style={{ fontSize: 13.5, fontWeight: 700, color }}>{value}</div>
    </div>
  );
}
