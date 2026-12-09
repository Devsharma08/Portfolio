import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Award, Code2, Github, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import SectionTitle from './SectionTitle';

interface GitHubDay {
  date: string;
  count: number;
  level: number;
}

interface GitHubActivity {
  total: { lastYear: number };
  contributions: GitHubDay[];
}

interface LeetCodeActivity {
  totalSolved: number;
  submissionCalendar: Record<string, number>;
}

type ActivityState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

const GITHUB_ACTIVITY_URL = `https://github-contributions-api.jogruber.de/v4/${PORTFOLIO_DATA.profile.username}?y=last`;
const LEETCODE_ACTIVITY_URL = 'https://alfa-leetcode-api.onrender.com/userProfile/Dev_sharma87';

export default function Activity() {
  const [github, setGithub] = useState<ActivityState<GitHubActivity>>({ status: 'loading' });
  const [leetcode, setLeetcode] = useState<ActivityState<LeetCodeActivity>>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    const loadGitHub = async () => {
      try {
        const payload = await fetchActivity(GITHUB_ACTIVITY_URL, controller.signal);
        if (!isGitHubActivity(payload)) throw new Error('The activity response was not in the expected format.');
        setGithub({ status: 'success', data: payload });
      } catch (error) {
        if (!controller.signal.aborted) {
          setGithub({ status: 'error', message: describeError('GitHub', error) });
        }
      }
    };

    const loadLeetCode = async () => {
      try {
        const payload = await fetchActivity(LEETCODE_ACTIVITY_URL, controller.signal);
        if (!isLeetCodeActivity(payload)) throw new Error('The activity response was not in the expected format.');
        setLeetcode({ status: 'success', data: payload });
      } catch (error) {
        if (!controller.signal.aborted) {
          setLeetcode({ status: 'error', message: describeError('LeetCode', error) });
        }
      }
    };

    void loadGitHub();
    void loadLeetCode();
    return () => controller.abort();
  }, []);

  return (
    <section id="activity" className="viewport-section" aria-labelledby="section-title-activity">
      <SectionTitle
        id="activity"
        number="04"
        label="Activity"
        title="Every day adds up"
        description="Daily contributions and problem-solving activity from my public profiles."
      />
      <div className="section-screen section-body-screen">
        <div className="container">
          <div className="activity-heatmaps">
            <ActivityPanel
              title="GitHub"
              subtitle="Contribution activity"
              icon={<Github size={19} aria-hidden="true" />}
              state={github}
              renderData={(data) => (
                <>
                  <div className="activity-total">
                    <strong>{data.total.lastYear.toLocaleString()}</strong>
                    <span>contributions in the last year</span>
                  </div>
                  <ContributionCalendar
                    label="GitHub"
                    days={data.contributions.map((day) => ({ ...day, future: false }))}
                  />
                </>
              )}
            />

            <ActivityPanel
              title="LeetCode"
              subtitle="Problem-solving activity"
              icon={<Code2 size={19} aria-hidden="true" />}
              state={leetcode}
              renderData={(data) => (
                <>
                  <div className="activity-total">
                    <strong>{data.totalSolved.toLocaleString()}</strong>
                    <span>problems solved</span>
                  </div>
                  <ContributionCalendar
                    label="LeetCode"
                    days={Object.entries(data.submissionCalendar).map(([timestamp, count]) => ({
                      date: new Date(Number(timestamp) * 1000).toISOString().slice(0, 10),
                      count,
                      level: levelForCount(count),
                      future: false,
                    }))}
                  />
                </>
              )}
            />
          </div>

          <div className="activity-highlights">
            {PORTFOLIO_DATA.achievements.map((achievement, index) => (
              <article key={achievement} className="activity-highlight card">
                <span className="activity-icon" aria-hidden="true">
                  {index === 0 ? <Award size={17} /> : <Trophy size={17} />}
                </span>
                <p>{achievement}</p>
              </article>
            ))}
          </div>

          <div className="activity-certifications">
            <span>Certifications</span>
            {PORTFOLIO_DATA.certifications.map((certification) => (
              <span className="certification-pill" key={certification}>{certification}</span>
            ))}
          </div>
          <p className="activity-attribution">Heatmaps refresh from public GitHub and LeetCode activity data.</p>
        </div>
      </div>
    </section>
  );
}

function ActivityPanel<T>({
  title,
  subtitle,
  icon,
  state,
  renderData,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  state: ActivityState<T>;
  renderData: (data: T) => ReactNode;
}) {
  return (
    <article className="activity-panel card">
      <header className="activity-panel-header">
        <div className="activity-profile">
          <span className="activity-profile-icon">{icon}</span>
          <span>
            <strong>{title}</strong>
            <small>{subtitle}</small>
          </span>
        </div>
      </header>
      {state.status === 'loading' && (
        <div className="activity-loading" role="status">Loading recent activity…</div>
      )}
      {state.status === 'error' && (
        <p className="activity-error" role="alert">{state.message}</p>
      )}
      {state.status === 'success' && renderData(state.data)}
    </article>
  );
}

function ContributionCalendar({ label, days }: { label: string; days: GitHubDay[] }) {
  const contributions = new Map(days.map((day) => [day.date, day]));
  const weeks: { date: string; count: number; level: number; future: boolean }[][] = [];
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  const current = new Date(end);
  current.setUTCDate(current.getUTCDate() - 364);
  current.setUTCDate(current.getUTCDate() - current.getUTCDay());

  for (let weekIndex = 0; weekIndex < 53; weekIndex += 1) {
    const week = [];
    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const date = current.toISOString().slice(0, 10);
      const future = current > end;
      const contribution = contributions.get(date);
      week.push({
        date,
        count: contribution?.count ?? 0,
        level: future ? 0 : contribution?.level ?? levelForCount(contribution?.count ?? 0),
        future,
      });
      current.setUTCDate(current.getUTCDate() + 1);
    }
    weeks.push(week);
  }

  const monthLabels = weeks.map((week, index) => {
    const firstOfMonth = week.find((day) => !day.future && day.date.endsWith('-01'));
    if (!firstOfMonth) return null;
    return (
      <span key={index} style={{ gridColumnStart: index + 1 }}>
        {new Date(`${firstOfMonth.date}T00:00:00Z`).toLocaleString('en', { month: 'short', timeZone: 'UTC' })}
      </span>
    );
  });

  return (
    <div className="contribution-calendar">
      <div className="heatmap-scroll">
        <div className="heatmap-months" aria-hidden="true">
          <span />
          <div>{monthLabels}</div>
        </div>
        <div className="heatmap-content">
          <div className="heatmap-weekday-labels" aria-hidden="true">
            <span />
            <span>Mon</span>
            <span />
            <span>Wed</span>
            <span />
            <span>Fri</span>
            <span />
          </div>
          <div
            className="heatmap-grid"
            role="img"
            aria-label={`${label} daily activity calendar for the last year`}
          >
            {weeks.map((week, index) => (
              <div className="heatmap-week" key={index}>
                {week.map((day) => (
                  <span
                    key={day.date}
                    className={`heatmap-day level-${day.level}${day.future ? ' future' : ''}`}
                    title={day.future ? '' : `${day.date}: ${day.count} ${label === 'GitHub' ? 'contributions' : 'submissions'}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="heatmap-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => <i className={`heatmap-day level-${level}`} key={level} />)}
        <span>More</span>
      </div>
    </div>
  );
}

async function fetchActivity(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}.`);
  return response.json();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isGitHubActivity(value: unknown): value is GitHubActivity {
  if (!isRecord(value) || !isRecord(value.total) || !Array.isArray(value.contributions)) return false;
  return typeof value.total.lastYear === 'number' &&
    Number.isFinite(value.total.lastYear) &&
    value.contributions.every((day) =>
    isRecord(day) &&
    typeof day.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
    typeof day.count === 'number' &&
    Number.isFinite(day.count) &&
    typeof day.level === 'number' &&
    Number.isFinite(day.level)
    );
}

function isLeetCodeActivity(value: unknown): value is LeetCodeActivity {
  if (!isRecord(value) || !isRecord(value.submissionCalendar) || typeof value.totalSolved !== 'number') return false;
  return Number.isFinite(value.totalSolved) && Object.entries(value.submissionCalendar).every(([timestamp, count]) =>
    /^\d{1,10}$/.test(timestamp) &&
    Number.isSafeInteger(Number(timestamp)) &&
    Number.isFinite(new Date(Number(timestamp) * 1000).getTime()) &&
    typeof count === 'number' &&
    Number.isFinite(count)
  );
}

function levelForCount(count: number): number {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

function describeError(source: string, error: unknown): string {
  const detail = error instanceof Error ? error.message : 'Unknown network error.';
  return `${source} activity could not be loaded. ${detail}`;
}
