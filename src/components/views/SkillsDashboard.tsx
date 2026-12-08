import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA, Skill } from '../../data';
import { Code as LucideCode, ShieldCheck } from 'lucide-react';

const TECH_SVG: Record<string, string> = {
  'typescript / javascript': '<svg width="18" height="18" viewBox="0 0 24 24" fill="#3178C6"><rect width="24" height="24" rx="4"/><path fill="#fff" d="M12 18.5V11H15V8.5H6V11H9V18.5H12ZM15 18.5H17.5V11.5H20V9H15V18.5Z"/></svg>',
  python: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#3776AB" d="M11.9 2C6.5 2 6.8 4.3 6.8 5.7V8.5H12V9.2H4.9C3.5 9.2 2 10.2 2 12.3C2 14.6 3.2 15.1 4.5 15.1H6.1V13.8C6.1 11.7 7.7 9.8 9.9 9.8H15.1V6.9C15.1 6.9 15.3 2 11.9 2Z"/><path fill="#FFE873" d="M12.1 22C17.5 22 17.2 19.7 17.2 18.3V15.5H12V14.8H19.1C20.5 14.8 22 13.8 22 11.7C22 9.4 20.8 8.9 19.5 8.9H17.9V10.2C17.9 12.3 16.3 14.2 14.1 14.2H8.9V17.1C8.9 17.1 8.7 22 12.1 22Z"/></svg>',
  'c / c++': '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#00599C" d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM11.1 16.3C9 16.3 7.5 14.7 7.5 12.2S9 8.2 11.1 8.2C12.3 8.2 13.3 8.8 13.9 9.8L12.1 10.9C11.9 10.4 11.5 10.1 11 10.1C10 10.1 9.3 11 9.3 12.3S10 14.4 11 14.4C11.5 14.4 11.9 14.1 12.2 13.7L14 14.7C13.4 15.7 12.3 16.3 11.1 16.3ZM18.5 13H17.5V14H16.5V13H15.5V12H16.5V11H17.5V12H18.5V13ZM21 13H20V14H19V13H18V12H19V11H20V12H21V13Z"/></svg>',
  java: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#ea2d2e" d="M12.9 8.2C13 8.2 13.1 8.3 13.2 8.3C13.6 8.5 13.9 8.9 14.1 9.4C14.7 11 13.3 12 11.8 12C11 12 10.2 11.7 9.8 11.2C9.4 10.7 9.2 10.1 9.4 9.5C9.7 8.3 11.4 8.2 12.9 8.2Z"/><path fill="#0073B7" d="M14.6 1.6C14.3 2.5 13.5 3.3 12.8 4C12 4.8 11.3 5.7 11.1 6.8C11 7.2 11.1 7.7 11.4 8C11.8 8.4 12.3 8.4 12.8 8.2C14.2 7.7 15.4 6.6 16 5.3C16.6 4 16.7 2.6 16.3 1.2C16.2 1 16 0.8 15.8 0.8C15.5 0.9 15 1.2 14.6 1.6Z"/><path fill="#ea2d2e" d="M9.1 18.5C9.3 19 9.8 19.3 10.4 19.5C11.5 19.8 13 19.8 14.3 19.4C14.7 19.3 15.2 19 15.4 18.7C15.8 18 15.5 17.3 14.6 16.8C13.5 16.2 12.1 15.9 10.7 15.9C9.7 15.9 9 16.2 8.7 16.7C8.4 17.2 8.6 17.9 9.1 18.5ZM19.2 16C17.6 17 14.6 17.7 12.1 17.8C9.5 17.9 7.4 17.3 6.9 16.3C6.4 15.3 7.8 14.2 10.2 13.5C10.7 13.3 11.2 13.2 11.8 13.2C12 13.2 12.3 13.2 12.5 13.2C14.8 13.3 17 13.9 18.5 14.8C19.3 15.1 19.6 15.6 19.2 16ZM12.1 12.1C11.3 12.1 10.4 12.2 9.6 12.4C6.5 13.1 4.1 14.4 3.7 16.1C3.3 17.9 5 19.6 8.3 20.6C9.5 21 11 21.1 12.5 21.1C14 21.1 15.4 20.9 16.7 20.5C20.1 19.4 22 17.5 21.6 15.6C21.2 13.9 17.9 12.6 13.8 12.2C13.2 12.2 12.6 12.1 12.1 12.1Z"/></svg>',
  sql: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#00758F" d="M12 2C6.5 2 2 4.2 2 7V17C2 19.8 6.5 22 12 22S22 19.8 22 17V7C22 4.2 17.5 2 12 2ZM20 7C20 8.3 16.4 10 12 10S4 8.3 4 7S7.6 4 12 4S20 5.7 20 7ZM20 12C20 13.3 16.4 15 12 15S4 13.3 4 12V9.5C5.8 11 8.8 11.8 12 11.8C15.2 11.8 18.2 11 20 9.5V12ZM20 17C20 18.3 16.4 20 12 20S4 18.3 4 17V14.5C5.8 16 8.8 16.8 12 16.8C15.2 16.8 18.2 16 20 14.5V17Z"/></svg>',
  react: '<svg width="18" height="18" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#61DAFB" strokeWidth="2" transform="rotate(0 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#61DAFB" strokeWidth="2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#61DAFB" strokeWidth="2" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="2" fill="#61DAFB"/></svg>',
  nextjs: '<svg width="18" height="18" viewBox="0 0 24 24" fill="black"><circle cx="12" cy="12" r="12" fill="black"/><path fill="white" d="M16.5 8.5L10 16.2H8.5V8.5H10V14.3L15.3 8.5H16.5Z"/><rect x="15" y="8.5" width="1.5" height="7.7" fill="white"/></svg>',
  tailwind: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#38BDF8" d="M12 6C8.7 6 6.7 7.7 6 11C8.7 10.3 10.3 11 11 13C12.3 11.7 13.7 11.3 15 12C15.7 10 14.7 8.3 12 6ZM6 13C2.7 13 0.7 14.7 0 18C2.7 17.3 4.3 18 5 20C6.3 18.7 7.7 18.3 9 19C9.7 17 8.7 15.3 6 13Z" transform="scale(0.9) translate(2, 2)"/></svg>',
  angular: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#DD0031" d="M12 2L2 5.5L3.5 17.5L12 22L20.5 17.5L22 5.5L12 2Z"/><path fill="white" d="M12 5.2L6.3 16.7H8.7L10 13.5H14L15.3 16.7H17.7L12 5.2ZM12 8.7L13.3 11.7H10.7L12 8.7Z"/></svg>',
  'node.js / express.js': '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#339933" d="M12 2L4 6.5V15.5L12 20L20 15.5V6.5L12 2Z"/><path fill="white" d="M12 5.5L6.5 8.7V13.8L12 17L17.5 13.8V8.7L12 5.5ZM11 8.5H13V13.5H11V8.5Z"/></svg>',
  aws: '<svg width="18" height="18" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#232F3E"/><path fill="#FF9900" d="M12 6.5C8.4 6.5 5.5 8.2 5.5 10.3C5.5 11.5 6.9 12.5 9 13L9.5 11.8C8.1 11.5 7 10.9 7 10.3C7 9.1 9.2 8 12 8C14.8 8 17 9.1 17 10.3C17 10.9 15.9 11.5 14.5 11.8L15 13C17.1 12.5 18.5 11.5 18.5 10.3C18.5 8.2 15.6 6.5 12 6.5ZM9 14.5C10.5 15.8 13.5 15.8 15 14.5L16 15.5C14 17.5 10 17.5 8 15.5L9 14.5Z"/></svg>',
  docker: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#2496ED" d="M2 11V14.5C2 17.5 5.5 19 12 19S22 17.5 22 14.5V11C22 11.2 21.8 13 12 13S2 11.2 2 11Z"/><rect x="5" y="7" width="3" height="3" fill="#2496ED"/><rect x="9" y="7" width="3" height="3" fill="#2496ED"/><rect x="13" y="7" width="3" height="3" fill="#2496ED"/><rect x="9" y="3" width="3" height="3" fill="#2496ED"/></svg>',
  kubernetes: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#326CE5" d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2ZM12 5.5L6.5 8.7V15.3L12 18.5L17.5 15.3V8.7L12 5.5Z"/></svg>',
  'postgresql / mysql': '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#336791" d="M12 2C6.5 2 3 5.5 3 10C3 15.5 8 18 8 21.5H9.5C9.5 19.5 8.5 18 10 16.5C12.5 18 16.5 17 18.5 14C20.5 11 20 7.5 18.5 5.5C17 3.5 14.5 2 12 2Z"/><circle cx="10" cy="9" r="1.5" fill="white"/></svg>',
  mongodb: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#47A248" d="M12 2C12 2 7 8 7 13C7 16.8 9.2 19 12 21.5C14.8 19 17 16.8 17 13C17 8 12 2 12 2ZM12 18C10.3 18 9 16.5 9 14.5C9 12 12 8 12 8C12 8 15 12 15 14.5C15 16.5 13.7 18 12 18Z"/></svg>',
  prisma: '<svg width="18" height="18" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#0C344B"/><path fill="white" d="M12 4L18.5 16.5H5.5L12 4ZM12 7.5L8.5 14.5H15.5L12 7.5Z"/></svg>',
  redis: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#DC382D" d="M12 2L2 6.5V11L12 15.5L22 11V6.5L12 2Z"/><path fill="#A41E15" d="M2 12.5V17L12 21.5L22 17V12.5L12 17L2 12.5Z"/></svg>',
  'vercel / render / linux': '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#000" stroke="#fff" strokeWidth="1.5" d="M12 2L2 19H22L12 2Z"/></svg>',
};

function normKey(name: string) {
  const n = name.toLowerCase();
  if (n.includes('typescript') || n.includes('javascript')) return 'typescript / javascript';
  if (n.includes('python')) return 'python';
  if (n.includes('c / c++') || n.includes('c++')) return 'c / c++';
  if (n.includes('java')) return 'java';
  if (n === 'sql') return 'sql';
  if (n.includes('react')) return 'react';
  if (n.includes('next.js')) return 'nextjs';
  if (n.includes('tailwind')) return 'tailwind';
  if (n.includes('angular')) return 'angular';
  if (n.includes('node.js') || n.includes('express.js')) return 'node.js / express.js';
  if (n.includes('aws')) return 'aws';
  if (n.includes('docker')) return 'docker';
  if (n.includes('kubernetes')) return 'kubernetes';
  if (n.includes('postgres') || n.includes('mysql')) return 'postgresql / mysql';
  if (n.includes('mongodb')) return 'mongodb';
  if (n.includes('prisma')) return 'prisma';
  if (n.includes('redis')) return 'redis';
  if (n.includes('vercel') || n.includes('render') || n.includes('linux')) return 'vercel / render / linux';
  return '';
}

const TechIcon = ({ svg }: { svg: string }) => (
  <span dangerouslySetInnerHTML={{ __html: svg }} style={{ display: 'inline-block', width: 18, height: 18, verticalAlign: 'middle' }} />
);

const GROUP_ICONS: Record<string, React.ElementType> = {
  Languages: LucideCode,
  Frontend: LucideCode,
  'Backend & APIs': LucideCode,
  'Cloud & DevOps': LucideCode,
  'AI, Streaming & Docs': LucideCode,
  'Databases & ORMs': LucideCode,
};

export default function SkillsDashboard() {
  const { skills, otherSkills, certifications, achievements } = PORTFOLIO_DATA;
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [activePct, setActivePct] = useState<Record<string, number>>({});
  const skillRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    Object.keys(skillRefs.current).forEach((key, i) => {
      const el = skillRefs.current[key];
      if (!el) return;
      setTimeout(() => {
        const skill = skills.flatMap((g) => g.skills).find((s) => s.name === key);
        if (skill && el) setActivePct((prev) => ({ ...prev, [key]: skill.pct }));
      }, i * 50);
    });
  }, [skills]);

  const getMatches = (skillName: string) => {
    const list: string[] = [];
    PORTFOLIO_DATA.projects.forEach((p) => {
      if (p.stack.some((s) => s.items.some((i) => i.toLowerCase().includes(skillName.toLowerCase())))) list.push(p.name);
    });
    PORTFOLIO_DATA.uiSamples.forEach((s) => {
      if (s.stack.some((st) => st.items.some((i) => i.toLowerCase().includes(skillName.toLowerCase())))) list.push(`${s.name} (UI)`);
    });
    return list;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30, maxWidth: 900 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <LucideCode size={20} style={{ color: 'var(--color-accent)' }} />
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--color-text)', margin: 0 }}>
          Technical Proficiencies
        </h1>
      </div>
      <p style={{ color: 'var(--color-text-soft)', fontSize: 15.5, lineHeight: 1.7, maxWidth: 720, margin: 0 }}>
        A curated stack of languages, frameworks, and tools I work with — click any skill to see where it&rsquo;s applied.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {skills.map((group) => {
          const isExpanded = selectedGroup === group.label;
          const GroupComp = GROUP_ICONS[group.label] || ShieldCheck;
          return (
            <div key={group.label} className="card" style={{ padding: 0, border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column' }}>
              <div
                onClick={() => setSelectedGroup(isExpanded ? null : group.label)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedGroup(isExpanded ? null : group.label)}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', cursor: 'pointer', userSelect: 'none', background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <GroupComp size={17} style={{ flexShrink: 0, color: group.color }} />
                  <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: group.color }}>{group.label}</span>
                </div>
                <span style={{ fontSize: 11, color: 'var(--color-muted)' }}>{isExpanded ? 'Collapse' : 'Expand skills'}</span>
              </div>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={isExpanded ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{ overflow: 'hidden', padding: '0 24px 20px' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 14 }}>
                  {group.skills.map((s) => {
                    const matches = getMatches(s.name);
                    const isSel = selectedSkill?.name === s.name;
                    const pct = activePct[s.name] ?? 0;
                    return (
                      <div
                        key={s.name}
                        ref={(el) => (skillRefs.current[s.name] = el)}
                        style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '10px 6px', borderRadius: 10, background: isSel ? 'var(--color-accent-glow)' : 'transparent', border: `1px solid ${isSel ? 'var(--color-accent)' : 'transparent'}`, cursor: 'pointer', transition: 'all 0.2s' }}
                        onClick={() => setSelectedSkill(isSel ? null : s)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <TechIcon svg={TECH_SVG[normKey(s.name)] || ''} />
                          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text)', flex: 1 }}>{s.name}</span>
                          <span style={{ fontSize: 12, color: 'var(--color-muted)', fontVariantNumeric: 'tabular-nums' }}>{s.pct}%</span>
                        </div>
                        <div className="skill-progress">
                          <div className="skill-progress-bar" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${group.color}, ${group.color}dd)` }} />
                        </div>
                        <AnimatePresence>
                          {isSel && matches.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              style={{ marginTop: 8, padding: '8px 10px', borderRadius: 8, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', fontSize: 12.5, color: 'var(--color-text-soft)' }}
                            >
                              <span style={{ display: 'block', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-muted)', marginBottom: 4 }}>Applied in</span>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {matches.map((m) => (
                                  <span key={m} style={{ fontSize: 12, padding: '3px 8px', borderRadius: 6, background: 'var(--color-accent-glow)', color: 'var(--color-accent)', border: '1px solid rgba(37,99,235,0.25)', fontWeight: 600 }}>{m}</span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 12 }}>
        {otherSkills.map((s) => (
          <div key={s.name} className="card" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>
            <span style={{ fontSize: 18 }}>{s.emoji}</span>
            {s.name}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', marginBottom: 14 }}>{certifications.length} Certifications</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {certifications.map((c) => (
              <div key={c} style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', fontSize: 12.5, color: 'var(--color-text)', borderLeft: '3px solid var(--color-accent)' }}>{c}</div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-muted)', marginBottom: 14 }}>{achievements.length} Achievements</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {achievements.map((a) => (
              <div key={a} style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)', fontSize: 12.5, color: 'var(--color-text)', borderLeft: '3px solid var(--color-text-soft)' }}>{a}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
