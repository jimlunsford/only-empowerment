// Public route IDs only. Tests compare these with the complete teaching sources.
export const executionTargets = [
  'why',
  'hesitation',
  'method',
  'continue',
  'change',
  'miss',
  'daily',
  'transfer',
  'reference',
  'identify',
  'negotiation',
  'start',
  'stack',
  'repeat',
];
export const executionScreens = [
  'welcome',
  'foundation',
  'identify',
  'negotiation',
  'switch',
  'stack',
  'repeat',
  'take-over',
  'recover',
  'arrange',
  'access',
  'capacity',
  'event',
  'event-wait',
  'event-close',
  'compare',
  'your-responsibility',
  'reference',
];
export const loopSections = [
  'introduction',
  'desire',
  'five-parts',
  'part-1',
  'part-2',
  'part-3',
  'part-4',
  'part-5',
  'two-loops',
  'recovery',
  'breaks',
  'restart',
  'next-pressure',
  'frameworks',
  'source',
  'reflection',
];

export function executionRoute(fragment: string): string | null {
  if (fragment === '/execution') return fragment;
  const screen = /^\/execution\/([a-z][a-z-]*)$/.exec(fragment)?.[1];
  if (screen && executionScreens.includes(screen)) return '/execution';
  const id = /^\/execution\?section=([a-z][a-z0-9-]*)$/.exec(fragment)?.[1];
  return id && executionTargets.includes(id) ? '/execution' : null;
}
export function loopRoute(fragment: string): string | null {
  if (
    fragment === '/loop' ||
    fragment === '/loop/practice' ||
    fragment === '/loop/practice?state=miss'
  )
    return fragment;
  const section = /^\/loop\?section=([a-z][a-z0-9-]*)$/.exec(fragment)?.[1];
  return section && loopSections.some((id) => id === section) ? '/loop' : null;
}
