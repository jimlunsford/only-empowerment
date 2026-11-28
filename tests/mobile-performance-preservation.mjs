import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import changes from './fixtures/mobile-performance-changes.json' with { type: 'json' };
const sha = (source) => createHash('sha256').update(source).digest('hex');

// Adapt existing byte guards only for this exact performance refactor. An
// additional copy, dependency or security edit still fails the earlier guards.
export function beforeMobilePerformanceSource(source, path) {
  const change = changes[path];
  if (!change || sha(source) !== change.afterSha256) return source;
  for (const edit of [...change.edits].reverse()) {
    assert.equal(source.slice(edit.start, edit.end), edit.after, path);
    source = source.slice(0, edit.start) + edit.before + source.slice(edit.end);
  }
  assert.equal(sha(source), change.beforeSha256, path);
  return source;
}
