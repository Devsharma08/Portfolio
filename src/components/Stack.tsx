import { useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowUpRight, Code2, Database, LayoutDashboard, Server, Sparkles, Workflow, type LucideIcon } from 'lucide-react';
import { PIPELINE_PROJECT, PORTFOLIO_DATA, PROJECTS_TO_DISPLAY, type SkillGroup } from '../data';
import ScrollSection from './ScrollSection';
import SpotlightCard from './SpotlightCard';

/** Where each skill was used. Names match project names in data.ts or company names in experience. */
const SKILL_EVIDENCE: Record<string, string[]> = {
  TypeScript: ['BraceRCE', 'VidSync AI'],
  Python: ['EGCA'],
  React: ['BraceRCE', 'VidSync AI', 'GifLab', 'Eascode', 'MobileCoderz'],
  'Next.js': ['VidSync AI'],
  Angular: ['MobileCoderz'],
  'Tailwind CSS': ['GifLab'],
  'Node.js': ['BraceRCE', 'VidSync AI', 'Eascode', 'MobileCoderz'],
  'Express.js': ['VidSync AI', 'MobileCoderz'],
  FastAPI: ['EGCA'],
  GraphQL: ['BraceRCE'],
  WebSockets: ['BraceRCE'],
  'JWT + RBAC': ['MobileCoderz'],
  PostgreSQL: ['BraceRCE'],
  MongoDB: ['MobileCoderz'],
  Prisma: ['BraceRCE'],
  Redis: ['BraceRCE', 'VidSync AI'],
  BullMQ: ['BraceRCE'],
  Docker: ['BraceRCE', 'VidSync AI'],
  'AWS EC2': ['BraceRCE'],
  'GitHub Actions': ['Portfolio'],
  n8n: ['n8n News Aggregator'],
  'Gemini API': ['VidSync AI'],
  RAG: ['VidSync AI'],
  Ollama: ['VidSync AI'],
  PaddleOCR: ['EGCA'],
};

const GROUP_ICONS: Record<string, LucideIcon> = {
  'Backend & APIs': Server,
  'Data & queues': Database,
  'AI & LLMs': Sparkles,
  Frontend: LayoutDashboard,
  'Infra & automation': Workflow,
  Languages: Code2,
};

type Focus = { kind: 'skill' | 'project'; name: string };

const LEAD_ORDER = [...PROJECTS_TO_DISPLAY, PIPELINE_PROJECT];
const PROJECT_NAMES = PORTFOLIO_DATA.projects
  .map((project) => project.name)
  .sort((a, b) => {
    const ia = LEAD_ORDER.indexOf(a);
    const ib = LEAD_ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
const ALL_EVIDENCE = new Set(Object.values(SKILL_EVIDENCE).flat());
const ROLE_NAMES = PORTFOLIO_DATA.experience.map((item) => item.company).filter((name) => ALL_EVIDENCE.has(name));
const ALL_SKILLS = PORTFOLIO_DATA.skills.flatMap((group) => group.skills.map((skill) => skill.name));

const mouseOnly = (handler: () => void) => (event: PointerEvent) => {
  if (event.pointerType === 'mouse') handler();
};

/** One colour per project, shared by the legend pills and the dots beside each skill. */
const PROJECT_COLOR: Record<string, string> = {
  BraceRCE: '#84cc16',
  'VidSync AI': '#38bdf8',
  EGCA: '#f59e0b',
  GifLab: '#f472b6',
  Eascode: '#2dd4bf',
  MobileCoderz: '#a78bfa',
  Portfolio: '#94a3b8',
  'n8n News Aggregator': '#fb923c',
};
const colorOf = (name: string) => PROJECT_COLOR[name] ?? '#94a3b8';

export default function Stack() {
  const alsoList = [
    ...PORTFOLIO_DATA.otherSkills.map((skill) => skill.name.replace(' Version Control', '').replace(' Testing', '')),
    'REST',
    'SSE',
  ];
  const groups = PORTFOLIO_DATA.skills;
  const [hovered, setHovered] = useState<Focus | null>(null);
  const [pinned, setPinned] = useState<Focus | null>(null);
  const focus = hovered ?? pinned;

  const relatedSkills = new Set<string>();
  const relatedProjects = new Set<string>();
  if (focus?.kind === 'skill') {
    relatedSkills.add(focus.name);
    (SKILL_EVIDENCE[focus.name] ?? []).forEach((name) => relatedProjects.add(name));
  } else if (focus?.kind === 'project') {
    relatedProjects.add(focus.name);
    ALL_SKILLS.filter((skill) => SKILL_EVIDENCE[skill]?.includes(focus.name)).forEach((skill) => relatedSkills.add(skill));
  }

  const toggle = (next: Focus) =>
    setPinned((current) => (current && current.kind === next.kind && current.name === next.name ? null : next));

  const bind = (target: Focus) => ({
    onPointerEnter: mouseOnly(() => setHovered(target)),
    onPointerLeave: mouseOnly(() => setHovered(null)),
    onFocus: () => setHovered(target),
    onBlur: () => setHovered(null),
    onClick: () => toggle(target),
  });

  const caption = (() => {
    if (!focus) return 'Hover, focus or tap a skill or a project to see how they connect.';
    if (focus.kind === 'skill') {
      const used = SKILL_EVIDENCE[focus.name] ?? [];
      return used.length > 0 ? `${focus.name}: used in ${used.join(', ')}.` : `${focus.name}: no project to show yet.`;
    }
    return `${focus.name}: ${relatedSkills.size} ${relatedSkills.size === 1 ? 'skill' : 'skills'} from this stack.`;
  })();
  const focusedProjectSlug = focus?.kind === 'project' && PROJECT_NAMES.includes(focus.name) ? slugify(focus.name) : null;

  return (
    <ScrollSection
      id="stack"
      number="03"
      label="Stack"
      title={<>A toolkit, <em>proven</em> by what I built.</>}
      description="Grouped by the kind of work each tool does. The coloured dots beside a skill show which projects or roles used it. Hover a dot, or a project above, to see the link."
    >
      <div className="stack sk-wrap" data-focus={focus ? focus.kind : undefined}>
        <div className="stack-rail card">
          <div className="stack-rail-row">
            <span className="stack-rail-label">Projects</span>
            <ul>
              {PROJECT_NAMES.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    className="rail-pill"
                    aria-pressed={pinned?.kind === 'project' && pinned.name === name}
                    data-state={railState(focus, relatedProjects, name)}
                    {...bind({ kind: 'project', name })}
                  >
                    <i className="rail-dot" style={{ '--pc': colorOf(name) } as CSSProperties} aria-hidden="true" />
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {ROLE_NAMES.length > 0 && (
            <div className="stack-rail-row">
              <span className="stack-rail-label">Roles</span>
              <ul>
                {ROLE_NAMES.map((name) => (
                  <li key={name}>
                    <button
                      type="button"
                      className="rail-pill"
                      aria-pressed={pinned?.kind === 'project' && pinned.name === name}
                      data-state={railState(focus, relatedProjects, name)}
                      {...bind({ kind: 'project', name })}
                    >
                      <i className="rail-dot" style={{ '--pc': colorOf(name) } as CSSProperties} aria-hidden="true" />
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="stack-rail-caption" aria-live="polite">
            {caption}
            {pinned && focusedProjectSlug && pinned.name === focus?.name && (
              <> <a href={`#work/${focusedProjectSlug}`}>Read the case study</a></>
            )}
          </p>
        </div>

        <div className="stack-grid">
          {groups.map((group, index) => (
            <StackCard
              key={group.label}
              group={group}
              index={index}
              focused={focus !== null}
              relatedSkills={relatedSkills}
              focusName={focus?.kind === 'project' ? focus.name : null}
              pinned={pinned}
              bind={bind}
            />
          ))}
        </div>
      </div>

      <div className="tk-row">
        <section className="tk-card" aria-labelledby="stack-also-title">
          <h3 id="stack-also-title">Also in the toolkit</h3>
          <ul className="tk-chips">
            {alsoList.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </section>
        <section className="tk-card tk-explore" aria-labelledby="stack-exploring-title">
          <h3 id="stack-exploring-title"><span className="tk-pulse" aria-hidden="true" />Currently exploring</h3>
          <ul className="tk-chips">
            {PORTFOLIO_DATA.exploring.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
    </ScrollSection>
  );
}

function railState(focus: Focus | null, related: Set<string>, name: string) {
  if (!focus) return undefined;
  if (focus.kind === 'project' && focus.name === name) return 'self';
  return related.has(name) ? 'related' : 'dim';
}

function StackCard({
  group,
  index,
  focused,
  relatedSkills,
  focusName,
  pinned,
  bind,
}: {
  group: SkillGroup;
  index: number;
  focused: boolean;
  relatedSkills: Set<string>;
  focusName: string | null;
  pinned: Focus | null;
  bind: (target: Focus) => Record<string, unknown>;
}) {
  const Icon = GROUP_ICONS[group.label] ?? Code2;
  const best = bestProject(group);
  const cardHasMatch = group.skills.some((skill) => relatedSkills.has(skill.name));

  return (
    <SpotlightCard className="sk-card card">
      <div className="sk-inner" data-dim={focused && !cardHasMatch ? 'true' : undefined}>
        <span className="sk-ghost" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <header className="sk-head">
          <span className="sk-icon"><Icon size={20} aria-hidden /></span>
          <div>
            <h3>{group.label}</h3>
            <p>{group.promise}</p>
          </div>
        </header>
        <ul className="sk-list">
          {group.skills.map((skill) => {
            const used = SKILL_EVIDENCE[skill.name] ?? [];
            const state = !focused ? undefined : relatedSkills.has(skill.name) ? 'related' : 'dim';
            return (
              <li key={skill.name} className="sk-row">
                <button
                  type="button"
                  className="sk-btn"
                  data-proof={used.length > 0 ? 'yes' : 'no'}
                  data-state={state}
                  aria-pressed={pinned?.kind === 'skill' && pinned.name === skill.name}
                  aria-label={used.length > 0 ? `${skill.name}, used in ${used.join(', ')}` : skill.name}
                  {...bind({ kind: 'skill', name: skill.name })}
                >
                  <span className="sk-name">{skill.name}</span>
                  <span className="sk-tags" aria-hidden="true">
                    {used.length > 0 ? (
                      used.map((name) => (
                        <i key={name} title={name} data-on={focusName === name ? 'true' : undefined} style={{ '--pc': colorOf(name) } as CSSProperties} />
                      ))
                    ) : (
                      <em>learning</em>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <footer className="sk-foot">
          {best ? (
            <a href={`#work/${slugify(best)}`}>
              <span>Best proof</span>{' '}
              <b>{best} <ArrowUpRight size={13} aria-hidden="true" /></b>
            </a>
          ) : (
            <span className="sk-learning">Learning by building</span>
          )}
        </footer>
      </div>
    </SpotlightCard>
  );
}

function bestProject(group: SkillGroup): string | null {
  const tally = new Map<string, number>();
  for (const skill of group.skills) {
    for (const name of SKILL_EVIDENCE[skill.name] ?? []) {
      if (PROJECT_NAMES.includes(name)) tally.set(name, (tally.get(name) ?? 0) + 1);
    }
  }
  let best: string | null = null;
  let top = 0;
  for (const name of PROJECT_NAMES) {
    const value = tally.get(name) ?? 0;
    if (value > top) { best = name; top = value; }
  }
  return best;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
