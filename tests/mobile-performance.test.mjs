import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { executionTargetIds } from '../src/execution-content.ts';
import { workshopScreenIds } from '../src/execution-workshop-content.ts';
import { loopSectionIds } from '../src/loop-content.ts';
import { executionTargets, executionScreens, loopSections } from '../src/route-metadata.ts';
import fontSubsets from '../scripts/font-subsets.json' with { type: 'json' };
import changes from './fixtures/mobile-performance-changes.json' with { type: 'json' };
import { beforeVite845Source } from './vite-8-4-5-preservation.mjs';
import { beforeMobilePerformanceSource } from './mobile-performance-preservation.mjs';

test('lightweight route allowlists exactly match every authored screen and section', () => {
  assert.deepEqual(executionTargets, executionTargetIds);
  assert.deepEqual(executionScreens, workshopScreenIds);
  assert.deepEqual(loopSections, loopSectionIds);
});

test('font subsets have content-addressed URLs and retain full original fallback files', () => {
  const css = readFileSync('src/period.css', 'utf8');
  assert.equal(Object.keys(fontSubsets).length, 6);
  for (const [original, subset] of Object.entries(fontSubsets)) {
    const full = readFileSync('public/fonts/' + original);
    const bytes = readFileSync('public/fonts/' + subset);
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    assert.ok(subset.endsWith('.' + hash + '.woff2'));
    assert.ok(bytes.length < full.length / 2);
    assert.ok(css.includes('/fonts/' + original));
    assert.ok(css.includes('/fonts/' + subset));
  }
});

test('performance changes preserve the prior source exactly and reject unrecognized edits', () => {
  for (const path of Object.keys(changes)) {
    const source = beforeVite845Source(readFileSync(path, 'utf8'), path);
    const original = execFileSync(
      'git',
      ['show', '09403c97d31b64ce6bd5ad45e171b9478fc8c910:' + path],
      { encoding: 'utf8' },
    );
    assert.equal(beforeMobilePerformanceSource(source, path), original, path);
    for (const mutated of [source + '\n', source.slice(1)])
      assert.equal(beforeMobilePerformanceSource(mutated, path), mutated, path);
  }
});
