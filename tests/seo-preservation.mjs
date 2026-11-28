import { beforeMobilePerformanceSource } from './mobile-performance-preservation.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import changes from './fixtures/seo-changes.json' with { type: 'json' };
const sha = (source) => createHash('sha256').update(source).digest('hex');

// Accept only the exact SEO and About reading edits before checking earlier content preservation.
export function beforeSeoSource(source, path) {
  source = beforeMobilePerformanceSource(source, path);
  const change = changes[path];
  if (!change || sha(source) !== change.afterSha256) return source;
  for (const edit of [...change.edits].reverse()) {
    assert.equal(source.slice(edit.start, edit.end), edit.after, path);
    source = source.slice(0, edit.start) + edit.before + source.slice(edit.end);
  }
  assert.equal(sha(source), change.beforeSha256, path);
  return source;
}
