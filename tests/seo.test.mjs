import test from 'node:test';
import assert from 'node:assert/strict';
import { sitemap, readingSeo } from '../scripts/seo.ts';

const document = (path, robots = 'index, follow') =>
  `<html><head><meta name="robots" content="${robots}"><link rel="canonical" href="https://onlyempowerment.com${path}"></head><body></body></html>`;

test('sitemap contains only emitted crawlable canonical documents, in stable order', () => {
  const pages = {
    '/read/loop.html': document('/read/loop.html'),
    '/': document('/'),
    '/read/hidden.html': document('/read/hidden.html', 'noindex, follow'),
    '/read/private.html': document('/read/private.html', 'NONE'),
    '/404.html': document('/404.html'),
    '/error.html': document('/error.html'),
    '/#/execution': document('/#/execution'),
    '/read/loop.html#practice': document('/read/loop.html#practice'),
    '/read/loop.css': 'body {}',
  };
  const xml = sitemap(pages);
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n/);
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.deepEqual(
    [...xml.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)].map((m) => m[1]),
    ['https://onlyempowerment.com/', 'https://onlyempowerment.com/read/loop.html'],
  );
  assert.equal(sitemap(Object.fromEntries(Object.entries(pages).reverse())), xml);
  assert.doesNotMatch(sitemap({ '/': document('/', 'noindex, nofollow') }), /<url>/);
});

test('missing, duplicate, fragment, query, off-site and mismatched canonicals fail the build', () => {
  const valid = document('/');
  const link = '<link rel="canonical" href="https://onlyempowerment.com/">';
  for (const html of [
    valid.replace(link, ''),
    valid.replace(link, link + link),
    valid.replace('https://onlyempowerment.com/', 'https://onlyempowerment.com/#/period'),
    valid.replace('https://onlyempowerment.com/', 'https://onlyempowerment.com/?page=home'),
    valid.replace('https://onlyempowerment.com/', 'https://dev.onlyempowerment.com/'),
    valid.replace('https://onlyempowerment.com/', 'https://onlyempowerment.com/read/index.html'),
  ])
    assert.throws(() => sitemap({ '/': html }), /self-referencing production canonical/);
});

test('reading metadata escapes HTML attributes and identifies the precise reading path', () => {
  assert.match(
    readingSeo('loop-practice'),
    /href="https:\/\/onlyempowerment.com\/read\/loop-practice.html"/,
  );
  assert.match(readingSeo('privacy'), /<meta name="description" content="[^"<>]+">/);
  assert.doesNotMatch(readingSeo('privacy'), /\u2014|#/);
});

test('SEO preservation accepts only pinned changes and rejects unknown bytes', async () => {
  const { beforeSeoSource } = await import('./seo-preservation.mjs');
  const { readFileSync } = await import('node:fs');
  const { execFileSync } = await import('node:child_process');
  const changes = JSON.parse(readFileSync('tests/fixtures/seo-changes.json', 'utf8'));
  for (const path of Object.keys(changes)) {
    const source = readFileSync(path, 'utf8');
    const original = execFileSync(
      'git',
      ['show', '4d9e48b402ccb90afeca601475c04ade98c2594a:' + path],
      { encoding: 'utf8' },
    );
    assert.equal(beforeSeoSource(source, path), original, path);
    for (const mutated of [source + '\n', source.slice(1)])
      assert.equal(beforeSeoSource(mutated, path), mutated, path);
  }
});
