import { Award, GraduationCap, Trophy, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import ActivityHeatmaps from './Activity';
import ScrollSection from './ScrollSection';
import SpotlightCard from './SpotlightCard';

const STAT_ICONS: Record<string, LucideIcon> = {
  LeetCode: Award,
  Hackathon: Trophy,
  'Oracle OCI': Award,
};

export default function Achievements() {
  const education = PORTFOLIO_DATA.education[0];
  const achievementStats = PORTFOLIO_DATA.achievementStats.filter((stat) => stat.label !== 'B.Tech CSE');

  return (
    <ScrollSection
      id="achievements"
      number="04"
      label="Activity"
      title={<>Evidence beyond the <em>projects</em>.</>}
      description="Milestones from problem solving, research, and the work behind the projects."
    >
      <div className="achievements-grid">
        {achievementStats.map((stat) => {
          const Icon = STAT_ICONS[stat.label];
          return (
            <SpotlightCard className="achievement-stat" key={stat.label}>
              <span className="achievement-stat-icon"><Icon size={17} aria-hidden="true" /></span>
              <strong>{stat.value}</strong>
              <span className="achievement-stat-label">{stat.label}</span>
              <p>{stat.detail}</p>
            </SpotlightCard>
          );
        })}
      </div>
      {education && (
        <p className="achievement-education">
          <GraduationCap size={15} aria-hidden="true" />
          <span>{education.level} · {education.school} · {education.desc}</span>
        </p>
      )}

      <div className="achievement-activity">
        <div className="achievement-subheading">
          <span className="eyebrow-mono">Daily practice</span>
          <h3>Consistency, over time.</h3>
        </div>
        <ActivityHeatmaps />
      </div>

      <details className="achievement-certifications">
        <summary><span className="eyebrow-mono">Certifications ({PORTFOLIO_DATA.certifications.length})</span></summary>
        <ul className="certification-list">
          {PORTFOLIO_DATA.certifications.map((certification) => (
            <li key={certification.name}>
              <span><strong>{certification.issuer}</strong> · {certification.name}</span>
              <time>{certification.year}</time>
              {certification.href && <a href={certification.href} target="_blank" rel="noopener noreferrer">Verify <ArrowUpRight size={13} aria-hidden="true" /></a>}
            </li>
          ))}
        </ul>
      </details>
    </ScrollSection>
  );
}
