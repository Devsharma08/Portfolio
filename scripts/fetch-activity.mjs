import { readFile, writeFile } from 'node:fs/promises';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
      if (response.ok) return await response.json();
      console.warn(`Activity endpoint returned ${response.status}: ${url}`);
    } catch (error) {
      console.warn(`Activity fetch attempt ${attempt + 1} failed: ${error.message}`);
    }
    if (attempt < 2) await delay(5_000);
  }
  return null;
}

async function readPreviousSnapshot() {
  try {
    const text = await readFile('public/activity.json', 'utf8');
    const snapshot = JSON.parse(text);
    if (snapshot && typeof snapshot === 'object') return snapshot;
    throw new Error('Previous activity snapshot must contain a JSON object.');
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw error;
  }
}

function normalizeGitHub(payload) {
  if (!payload || !Array.isArray(payload.contributions)) return null;
  const contributions = payload.contributions
    .filter((day) => typeof day?.date === 'string' && Number.isFinite(day?.count))
    .map((day) => ({
      date: day.date,
      count: day.count,
      level: Number.isInteger(day.level) ? Math.min(4, Math.max(0, day.level)) : levelForCount(day.count),
    }));
  if (contributions.length === 0) return null;
  const lastYearTotal = payload.total?.lastYear ??
    contributions.reduce((sum, day) => sum + day.count, 0);
  return { total: { lastYear: lastYearTotal }, contributions };
}

function normalizeLeetCode(payload) {
  if (!payload || !Number.isFinite(payload.totalSolved)) return null;
  let submissionCalendar = payload.submissionCalendar;
  if (typeof submissionCalendar === 'string') {
    try {
      submissionCalendar = JSON.parse(submissionCalendar);
    } catch {
      return null;
    }
  }
  if (!submissionCalendar || typeof submissionCalendar !== 'object' || Array.isArray(submissionCalendar)) return null;
  const calendar = Object.fromEntries(
    Object.entries(submissionCalendar).filter(([timestamp, count]) =>
      /^\d{1,10}$/.test(timestamp) && Number.isFinite(count)
    )
  );
  return { totalSolved: payload.totalSolved, submissionCalendar: calendar };
}

function levelForCount(count) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

const previous = await readPreviousSnapshot();
const [githubResponse, leetcodeResponse] = await Promise.all([
  getJson('https://github-contributions-api.jogruber.de/v4/Devsharma08?y=last'),
  getJson('https://alfa-leetcode-api.onrender.com/userProfile/Dev_sharma87'),
]);
const github = normalizeGitHub(githubResponse) ?? previous.github ?? null;
const leetcode = normalizeLeetCode(leetcodeResponse) ?? previous.leetcode ?? null;

await writeFile(
  'public/activity.json',
  `${JSON.stringify({ fetchedAt: new Date().toISOString(), github, leetcode }, null, 2)}\n`
);
