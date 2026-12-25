/**
 * Open jobs from Greenhouse's public job board API, read on the server so the
 * list is in the page's HTML. Kept in memory for five minutes; if Greenhouse
 * is slow or down, the last good list is used, else null.
 */
import { safeHref } from '@utils/safeHref';
import { GREENHOUSE_BOARD_PATTERN } from './options';

export interface Job {
  id: string;
  title: string;
  location: string;
  href: string;
}

export interface JobDepartment {
  name: string;
  jobs: Job[];
}

const CACHE_MS = 5 * 60 * 1000;
const RETRY_MS = 30 * 1000;
const TIMEOUT_MS = 3000;

const cache = new Map<string, { departments: JobDepartment[] | null; expires: number }>();

/** Requests under way, so visitors at the same moment share one. */
const pending = new Map<string, Promise<JobDepartment[] | null>>();

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

function parseDepartments(data: unknown): JobDepartment[] {
  const departments = (data as { departments?: unknown })?.departments;
  if (!Array.isArray(departments)) throw new Error('unexpected response');
  return departments.map((department) => ({
    name: text(department?.name),
    jobs: (Array.isArray(department?.jobs) ? department.jobs : [])
      .map((job: { id?: unknown; title?: unknown; location?: { name?: unknown }; absolute_url?: unknown }) => ({
        id: String(job?.id ?? ''),
        title: text(job?.title),
        location: text(job?.location?.name),
        href: safeHref(text(job?.absolute_url)) ?? '',
      }))
      .filter((job: Job) => job.title && job.href),
  }));
}

export async function getOpenJobs(boardToken: string): Promise<JobDepartment[] | null> {
  if (!GREENHOUSE_BOARD_PATTERN.test(boardToken)) return null;
  const cached = cache.get(boardToken);
  if (cached && cached.expires > Date.now()) return cached.departments;

  let request = pending.get(boardToken);
  if (!request) {
    request = loadJobs(boardToken, cached?.departments ?? null).finally(() => pending.delete(boardToken));
    pending.set(boardToken, request);
  }
  return request;
}

async function loadJobs(boardToken: string, lastGood: JobDepartment[] | null): Promise<JobDepartment[] | null> {
  try {
    const response = await fetch(`https://boards-api.greenhouse.io/v1/boards/${boardToken}/departments`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const departments = parseDepartments(await response.json());
    cache.set(boardToken, { departments, expires: Date.now() + CACHE_MS });
    return departments;
  } catch (error) {
    console.error('[open positions] Greenhouse request failed:', error);
    cache.set(boardToken, { departments: lastGood, expires: Date.now() + RETRY_MS });
    return lastGood;
  }
}

/** Jobs of the named departments, in the order the names are given. */
export function jobsInDepartments(departments: JobDepartment[], names: string[]): Job[] {
  const wanted = new Set(names.map((name) => name.trim().toLowerCase()).filter(Boolean));
  return [...wanted].flatMap((name) =>
    departments.filter((department) => department.name.toLowerCase() === name).flatMap((department) => department.jobs),
  );
}

/** One job from each group in turn, so "All" shows a mix. Each job once. */
export function mixJobs(groups: Job[][], limit: number): Job[] {
  const mixed = new Map<string, Job>();
  const longest = Math.max(0, ...groups.map((group) => group.length));
  for (let row = 0; row < longest; row += 1) {
    for (const group of groups) {
      if (mixed.size >= limit) return [...mixed.values()];
      if (group[row]) mixed.set(group[row].id, group[row]);
    }
  }
  return [...mixed.values()];
}
