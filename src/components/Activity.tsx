import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowUpRight, Code2, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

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

interface ActivitySnapshot {
  fetchedAt: string;
  github: GitHubActivity | null;
  leetcode: LeetCodeActivity | null;
}

type SnapshotState =
  | { status: 'loading' }
  | { status: 'loaded'; data: ActivitySnapshot }
  | { status: 'unavailable' };

export default function ActivityHeatmaps() {
  const [snapshot, setSnapshot] = useState<SnapshotState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    fetch('/activity.json', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Activity snapshot request failed (${response.status}).`);
        const payload: unknown = await response.json();
        if (!isActivitySnapshot(payload)) throw new Error('Activity snapshot has an unexpected shape.');
        setSnapshot({ status: 'loaded', data: payload });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error('Unable to load the local activity snapshot.', error);
        setSnapshot({ status: 'unavailable' });
      });
    return () => controller.abort();
  }, []);

  if (snapshot.status === 'unavailable') return null;
  const data = snapshot.status === 'loaded' ? snapshot.data : null;
  const updatedAt = data ? new Date(data.fetchedAt) : null;
  const updatedLabel = updatedAt && Number.isFinite(updatedAt.getTime())
    ? `Updated ${updatedAt.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}`
    : null;

  return (
    <>
      <div className="activity-heatmaps">
        <ActivityPanel
          title="GitHub"
          subtitle="Contribution activity"
          icon={<Github size={19} aria-hidden="true" />}
          href={PORTFOLIO_DATA.socials.find((social) => social.id === 'github')?.href}
          loading={!data}
          data={data?.github ?? null}
          renderData={(activity) => (
            <>
              <div className="activity-total">
                <strong>{activity.total.lastYear.toLocaleString()}</strong>
                <span>contributions in the last year</span>
              </div>
              <ContributionCalendar
                label="GitHub"
                days={activity.contributions.map((day) => ({ ...day, future: false }))}
              />
            </>
          )}
        />
        <ActivityPanel
          title="LeetCode"
          subtitle="Problem-solving activity"
          icon={<Code2 size={19} aria-hidden="true" />}
          href={PORTFOLIO_DATA.socials.find((social) => social.id === 'leetcode')?.href}
          loading={!data}
          data={data?.leetcode ?? null}
          renderData={(activity) => (
            <>
              <div className="activity-total">
                <strong>{activity.totalSolved >= 250 ? activity.totalSolved.toLocaleString() : '250+'}</strong>
                <span>problems solved</span>
              </div>
              <ContributionCalendar
                label="LeetCode"
                days={Object.entries(activity.submissionCalendar).map(([timestamp, count]) => ({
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
      {updatedLabel && <p className="activity-attribution">{updatedLabel}</p>}
    </>
  );
}

function ActivityPanel<T>({
  title,
  subtitle,
  icon,
  href,
  data,
  loading,
  renderData,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  href?: string;
  data: T | null;
  loading: boolean;
  renderData: (data: T) => ReactNode;
}) {
  if (!loading && data === null) return null;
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
        {href && (
          <a className="activity-profile-link" href={href} target="_blank" rel="noopener noreferrer">
            Profile <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </header>
      {loading ? (
        <div className="activity-skeleton" role="status" aria-label={`Loading ${title} activity`}>
          <span />
          <span />
        </div>
      ) : data ? renderData(data) : null}
    </article>
  );
}

function ContributionCalendar({ label, days }: { label: string; days: (GitHubDay & { future: boolean })[] }) {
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
      <div
        className="heatmap-scroll"
        role="region"
        aria-label={`${label} activity calendar; scroll horizontally to explore the year`}
        tabIndex={0}
      >
        <div className="heatmap-months" aria-hidden="true"><span /><div>{monthLabels}</div></div>
        <div className="heatmap-content">
          <div className="heatmap-weekday-labels" aria-hidden="true">
            <span /><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span />
          </div>
          <div className="heatmap-grid" role="img" aria-label={`${label} daily activity calendar for the last year`}>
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

function isActivitySnapshot(value: unknown): value is ActivitySnapshot {
  if (typeof value !== 'object' || value === null || !('fetchedAt' in value)) return false;
  const snapshot = value as Record<string, unknown>;
  return typeof snapshot.fetchedAt === 'string' &&
    (snapshot.github === null || isGitHubActivity(snapshot.github)) &&
    (snapshot.leetcode === null || isLeetCodeActivity(snapshot.leetcode));
}

function isGitHubActivity(value: unknown): value is GitHubActivity {
  if (typeof value !== 'object' || value === null) return false;
  const data = value as Record<string, unknown>;
  if (typeof data.total !== 'object' || data.total === null || !Array.isArray(data.contributions)) return false;
  const total = data.total as Record<string, unknown>;
  return typeof total.lastYear === 'number' && Number.isFinite(total.lastYear) &&
    data.contributions.every((item) => {
      if (typeof item !== 'object' || item === null) return false;
      const day = item as Record<string, unknown>;
      return typeof day.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
        typeof day.count === 'number' && Number.isFinite(day.count) &&
        typeof day.level === 'number' && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4;
    });
}

function isLeetCodeActivity(value: unknown): value is LeetCodeActivity {
  if (typeof value !== 'object' || value === null) return false;
  const data = value as Record<string, unknown>;
  if (typeof data.totalSolved !== 'number' || !Number.isFinite(data.totalSolved) ||
      typeof data.submissionCalendar !== 'object' || data.submissionCalendar === null) return false;
  return Object.entries(data.submissionCalendar).every(([timestamp, count]) =>
    /^\d{1,10}$/.test(timestamp) && Number.isSafeInteger(Number(timestamp)) &&
    Number.isFinite(new Date(Number(timestamp) * 1000).getTime()) &&
    typeof count === 'number' && Number.isFinite(count)
  );
}

function levelForCount(count: number): number {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}
