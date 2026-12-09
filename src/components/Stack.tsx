import {
  CloudCog,
  Film,
  GitBranch,
  Send,
  Sparkles,
  TestTube2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { getTechnologyIcon, getTechnologyIconColor } from '../utils/technologyIcons';
import SectionTitle from './SectionTitle';

const TOOLKIT_ICONS: Record<string, LucideIcon> = {
  'Git Version Control': GitBranch,
  'TDD & Unit Testing': TestTube2,
  'Agile / Scrum Sprints': Workflow,
  'FFmpeg WASM & Video Processing': Film,
  'API Testing (Postman)': Send,
  'Oracle Cloud Infrastructure': CloudCog,
};

export default function Stack() {
  const { skills, otherSkills } = PORTFOLIO_DATA;
  const tools = skills.flatMap((group) => group.skills.map((skill) => skill.name));

  return (
    <section id="stack" className="viewport-section" aria-labelledby="section-title-stack">
      <SectionTitle
        id="stack"
        number="03"
        label="Stack"
        title="Tools I reach for"
        description="Technologies I use to design, build, and ship dependable products."
      />
      <div className="section-screen section-body-screen">
        <div className="container">
          <ul className="sr-only">
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          <div className="tool-marquees" aria-hidden="true">
            <ToolMarquee tools={tools.filter((_, index) => index % 2 === 0)} direction="forward" />
            <ToolMarquee tools={tools.filter((_, index) => index % 2 === 1)} direction="reverse" />
          </div>

          <div className="other-skills-panel">
            <div className="toolkit-heading">
              <span className="toolkit-heading-icon"><Sparkles size={19} aria-hidden="true" /></span>
              <h3>Also in the toolkit</h3>
              <p>Small habits and tools that make the whole workflow better.</p>
            </div>
            <div className="toolkit-list">
              {otherSkills.map((skill) => {
                const Icon = TOOLKIT_ICONS[skill.name];
                return (
                  <div className="toolkit-chip" key={skill.name}>
                    <span><Icon size={17} aria-hidden="true" /></span>
                    {skill.name}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToolMarquee({ tools, direction }: { tools: string[]; direction: 'forward' | 'reverse' }) {
  return (
    <div className={`tool-marquee ${direction}`}>
      <div className="tool-marquee-track">
        <ToolGroup tools={tools} />
        <ToolGroup tools={tools} />
      </div>
    </div>
  );
}

function ToolGroup({ tools }: { tools: string[] }) {
  return (
    <div className="tool-marquee-group">
      {tools.map((tool) => {
        const Icon = getTechnologyIcon(tool);
        return (
          <span className="tool-chip" key={tool}>
            <Icon
              size={16}
              style={{ color: getTechnologyIconColor(tool) ?? 'var(--accent)' }}
              aria-hidden="true"
            />
            {tool}
          </span>
        );
      })}
    </div>
  );
}
