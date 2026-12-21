import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import changes from './fixtures/copyright-notice-changes.json' with { type: 'json' };
const sha = (source) => createHash('sha256').update(source).digest('hex');

// Reverse only the exact December 21, 2026 copyright-year edit (the footer line gained
// "2026 "), so every earlier byte guard still sees the source it was written against.
// Any other edit leaves the hash unmatched and still fails those guards.
export function beforeCopyrightNoticeSource(source, path) {
  const change = changes[path];
  if (!change || sha(source) !== change.afterSha256) return source;
  for (const edit of [...change.edits].reverse()) {
    assert.equal(source.slice(edit.start, edit.end), edit.after, path);
    source = source.slice(0, edit.start) + edit.before + source.slice(edit.end);
  }
  assert.equal(sha(source), change.beforeSha256, path);
  return source;
}
