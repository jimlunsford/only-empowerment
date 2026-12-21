import { assertApprovedCiWorkflow } from './ci-workflow-preservation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import changes from './fixtures/homepage-positioning-band-changes.json' with { type: 'json' };
import { beforeVite845Source } from './vite-8-4-5-preservation.mjs';
import { beforeCopyrightNoticeSource } from './copyright-notice-preservation.mjs';
import { beforeFooterCreditSource } from './footer-credit-preservation.mjs';
import { beforeHomepagePositioningSource } from './homepage-positioning-preservation.mjs';
const base = 'a9d7e9d5549fac250ccba7d0653b5d92904f1065';

test('homepage positioning and About integration accept only pinned edits and preserve other source bytes', () => {
  assert.deepEqual(Object.keys(changes).sort(), [
    'scripts/framework-links.ts',
    'scripts/privacy-reading.ts',
    'scripts/site-footer.ts',
    'src/Rebuild.tsx',
    'src/framework-home-content.ts',
    'src/main.tsx',
    'src/period-homepage.css',
    'vite.config.ts',
  ]);
  const paths = execFileSync(
    'git',
    [
      'ls-tree',
      '-r',
      '--name-only',
      base,
      'src',
      'scripts',
      'public',
      'ops',
      '.github',
      'index.html',
      'vite.config.ts',
      'package.json',
      'package-lock.json',
    ],
    { encoding: 'utf8' },
  )
    .trim()
    .split('\n');
  for (const path of paths) {
    if (path === '.github/workflows/ci.yml') {
      assertApprovedCiWorkflow(readFileSync(path, 'utf8'));
      continue;
    }
    const source = beforeCopyrightNoticeSource(
      beforeVite845Source(beforeFooterCreditSource(readFileSync(path, 'utf8'), path), path),
      path,
    );
    const original = execFileSync('git', ['show', base + ':' + path], {
      encoding: 'utf8',
      maxBuffer: 5 * 1024 * 1024,
    });
    assert.equal(beforeHomepagePositioningSource(source, path), original, path);
    if (!changes[path]) continue;
    assert.doesNotMatch(source, /\u2014/, path);
    for (const mutated of [source + '\n', source.slice(1)])
      assert.equal(
        beforeHomepagePositioningSource(mutated, path),
        mutated,
        path + ': reject unknown bytes',
      );
  }
});
