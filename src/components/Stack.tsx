import {
  CloudCog,
  GitBranch,
  Send,
  Sparkles,
  TestTube2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { getTechnologyIcon, getTechnologyIconColor } from '../utils/technologyIcons';
import ScrollSection from './ScrollSection';

const TOOLKIT_ICONS: Record<string, LucideIcon> = {
  'Git Version Control': GitBranch,
  'Jest Testing': TestTube2,
  'Postman API Testing': Send,
  'GitHub Actions': Workflow,
  'Oracle Cloud Certifications': CloudCog,
};

export default function Stack() {
  const { skills, otherSkills } = PORTFOLIO_DATA;
  const tools = skills.flatMap((group) => group.skills.map((skill) => skill.name));

  return (
    <ScrollSection
      id="stack"
      number="02"
      label="Stack"
      title="Tools I reach for"
      description="Technologies I use to design, build, and ship dependable products."
    >
      <ul className="sr-only">
        {tools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
      <div className="tool-categories" aria-hidden="true">
        {skills.map((group, index) => (
          <div className="tool-category" key={group.label}>
            <span className="tool-category-label">{group.label}</span>
            <ToolMarquee
              tools={group.skills.map((skill) => skill.name)}
              direction={index % 2 === 0 ? 'forward' : 'reverse'}
            />
          </div>
        ))}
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
    </ScrollSection>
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
