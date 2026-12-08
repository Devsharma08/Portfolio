import {
  Atom,
  BrainCircuit,
  Braces,
  Cloud,
  CloudCog,
  Code2,
  Container,
  Database,
  Film,
  GitBranch,
  Network,
  Send,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

const TOOL_ICON_RULES: [RegExp, LucideIcon][] = [
  [/react|angular|next\.?js/i, Atom],
  [/python|fastapi|jest/i, Terminal],
  [/java|c\s*\/\s*c\+\+|typescript|javascript|html|css/i, Braces],
  [/postgres|mysql|mongo|prisma|redis|sql/i, Database],
  [/aws|cloud|vercel|render|linux|vps|oracle/i, Cloud],
  [/docker|kubernetes|terraform/i, Container],
  [/node|express|graphql|rest|websocket|socket|jwt|rbac|bullmq|api|sse/i, Network],
  [/ollama|gemini|hugging|rag|model|embedding|nomic|paddle|mcp|n8n|ai/i, BrainCircuit],
  [/github|git|ci\/cd/i, GitBranch],
  [/tailwind|responsive/i, Wind],
];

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
    <section id="stack" className="reveal reveal-delay-1">
      <div className="container">
        <div className="section-head">
          <div className="kicker"><span className="num">03</span><span> · </span>Stack</div>
          <h2>Tools I reach for</h2>
          <p>Technologies I use to design, build, and ship dependable products.</p>
        </div>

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
        const Icon = TOOL_ICON_RULES.find(([pattern]) => pattern.test(tool))?.[1] ?? Code2;
        return (
          <span className="tool-chip" key={tool}>
            <Icon size={16} aria-hidden="true" />
            {tool}
          </span>
        );
      })}
    </div>
  );
}
