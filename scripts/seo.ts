import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const origin = 'https://onlyempowerment.com';
const descriptions = {
  about:
    'Learn why Only Empowerment offers free education, how its four frameworks connect, and how founder Jim Lunsford puts empowerment into practice.',
  index:
    'Read or print complete lessons from The PERIOD Code, How to Rebuild Yourself, The Discipline Loop and Pure Execution Mode by Jim Lunsford.',
  privacy:
    'Learn how Only Empowerment handles privacy, optional answers, hosting and source verification, without accounts, analytics or tracking cookies.',
  ownership:
    'Read the complete Ownership lesson from The PERIOD Code, with practical examples and an optional exercise for taking responsibility for your next action.',
  purpose:
    'Read the complete Purpose lesson from The PERIOD Code and compare how direction and available capacity shape an evening.',
  resilience:
    'Read the complete Resilience lesson from The PERIOD Code, including a worked example and all five pressure notes.',
  integrity:
    'Read the complete Integrity lesson from The PERIOD Code, with a fictional record, response comparisons, annotations and correction.',
  discipline:
    'Read the complete Discipline lesson from The PERIOD Code, including the worked example and practical application.',
  empowerment:
    'Read the complete Empowerment lesson from The PERIOD Code, including the worked example and practical application.',
  standard:
    'Use The PERIOD Code on paper to define a standard and put it into practice without JavaScript or an account.',
  rebuild:
    'Read How to Rebuild Yourself by Jim Lunsford, with the complete guide, worked examples and alternatives in a printable reading edition.',
  loop: 'Read The Discipline Loop by Jim Lunsford, with complete teaching and every outcome from the pressure-point example.',
  'loop-practice':
    'Explore the complete pressure-point example from The Discipline Loop, including every choice, outcome and explanation.',
  execution:
    'Read Pure Execution Mode by Jim Lunsford, including every workshop choice, consequence, worked example and explanation.',
} as const;
export type ReadingPage = keyof typeof descriptions;
const escapeXml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

export function readingSeo(page: ReadingPage): string {
  return `<meta name="description" content="${escapeXml(descriptions[page])}"><link rel="canonical" href="${origin}/read/${page}.html">`;
}

// Only emitted HTML documents can become sitemap entries. Invalid canonicals fail the build.
export function sitemap(pages: Record<string, string>): string {
  const urls = Object.entries(pages)
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([path, html]) => {
      if (path !== '/' && !/^\/read\/[a-z0-9-]+\.html$/.test(path)) return [];
      const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
      const robots = [...head.matchAll(/<meta\b[^>]*name="robots"[^>]*content="([^"]*)"[^>]*>/gi)];
      if (robots.some((match) => /\b(?:noindex|none)\b/i.test(match[1]))) return [];
      const canonicals = [
        ...head.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]*)"[^>]*>/gi),
      ];
      if (canonicals.length !== 1 || canonicals[0][1] !== origin + path)
        throw new Error(`Expected one self-referencing production canonical for ${path}`);
      return [`  <url><loc>${escapeXml(origin + path)}</loc></url>`];
    });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

export function writeSitemap(directory: string): void {
  const pages: Record<string, string> = {
    '/': readFileSync(join(directory, 'index.html'), 'utf8'),
  };
  for (const name of readdirSync(join(directory, 'read')))
    if (name.endsWith('.html'))
      pages[`/read/${name}`] = readFileSync(join(directory, 'read', name), 'utf8');
  writeFileSync(join(directory, 'sitemap.xml'), sitemap(pages), 'utf8');
}
