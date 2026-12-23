import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

// README.md is the repository's front page. CONTRIBUTING.md (README) has the rules.
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const readme = read('README.md');
const pkg = JSON.parse(read('package.json'));

const sections = [
  'Screenshots',
  'What It Does',
  'How It Was Built',
  'Run It',
  'Status',
  'Documents',
  'License and Credits',
  'About the Maintainer',
];
const projects = [
  'Free Country',
  'Bonumark Stream',
  'Legend of the Green Dragon: Resurrection',
  'Only Empowerment',
  'Proof',
];
const minor = /^(a|an|the|and|but|or|nor|at|by|for|in|of|on|to|as)$/;
const wording =
  /\b(open to (work|(new |remote )?roles)|looking for (work|a job|a role)|job (search|hunt)|hire me|available for hire|publishing systems?|wordpress software)\b/i;

const withoutCode = (text) => text.replace(/^```[\s\S]*?^```$/gm, '').replace(/`[^`\n]*`/g, '');
const headings = (text) =>
  [...withoutCode(text).matchAll(/^(#{1,6}) (.+)$/gm)].map((m) => [m[1].length, m[2].trim()]);
const section = (text, name) => text.split(`\n## ${name}\n`)[1]?.split('\n## ')[0] ?? '';
const slug = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, '')
    .replaceAll(' ', '-');
const anchors = (path) => [...read(path).matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1].trim()));

const checks = {
  sections(text) {
    const all = headings(text);
    assert.match(text, /^# Only Empowerment\n\n[A-Z]/);
    assert.equal(all.filter(([level]) => level === 1).length, 1);
    assert.deepEqual(
      all.filter(([level]) => level === 2).map(([, name]) => name),
      sections,
    );
  },
  titleCase(text) {
    for (const [, heading] of headings(text))
      heading.split(' ').forEach((word, index) => {
        assert.ok(/^[A-Z0-9]/.test(word) || (index > 0 && minor.test(word)), heading);
      });
  },
  dashes(text) {
    assert.doesNotMatch(text, /[\u2013\u2014]/);
  },
  wording(text) {
    assert.doesNotMatch(text, wording);
  },
  version(text) {
    const stated = /\*\*Current version:\*\* (\d+\.\d+\.\d+\S*?),/.exec(section(text, 'Status'));
    assert.equal(stated?.[1], pkg.version);
  },
  commands(text) {
    const run = section(text, 'Run It');
    const node = /Node\.js (\d+)/.exec(run)?.[1];
    assert.equal(node, read('.nvmrc').trim().split('.')[0]);
    assert.ok(pkg.engines.node.startsWith(`>=${node} `));
    const scripts = [...run.matchAll(/npm run ([\w:-]+)/g)].map((m) => m[1]);
    assert.ok(scripts.length > 0);
    for (const script of scripts) assert.ok(pkg.scripts[script], script);
  },
  links(text) {
    const plain = withoutCode(text);
    const targets = [
      ...[...plain.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]),
      ...[...plain.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]),
    ];
    for (const target of targets) {
      if (/^https:\/\//.test(target)) continue;
      const [path, anchor] = target.split('#');
      assert.ok(path && existsSync(new URL(path, root)), target);
      if (anchor) assert.ok(anchors(path).includes(anchor), target);
    }
  },
  images(text) {
    const markdown = [...text.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)].map((m) => [m[2], m[1]]);
    const html = [...text.matchAll(/<img\b[^>]*>/g)].map(([tag]) => [
      /src="([^"]*)"/.exec(tag)?.[1],
      /alt="([^"]*)"/.exec(tag)?.[1],
    ]);
    const shown = [...markdown, ...html];
    for (const [path, alt] of shown) assert.ok(alt?.trim(), `${path} needs alt text`);
    assert.deepEqual(
      shown.map(([path]) => path).sort(),
      readdirSync(new URL('docs/images/', root))
        .map((name) => `docs/images/${name}`)
        .sort(),
    );
    for (const line of text.split('\n')) {
      const widths = [...line.matchAll(/<img\b[^>]*>/g)].map(
        ([tag]) => /width="(\d+)"/.exec(tag)?.[1],
      );
      if (widths.length > 1) assert.ok(widths[0] && new Set(widths).size === 1, 'image widths');
    }
  },
  maintainer(text) {
    const about = section(text, 'About the Maintainer');
    const listed = [...about.matchAll(/^- \*\*\[?(.+?)(?:\]\([^)]*\))?:\*\* /gm)].map((m) => m[1]);
    assert.deepEqual(listed, projects);
    assert.ok(about.includes('- **Only Empowerment:** this project.\n'));
    assert.match(
      about.trim().split('\n').at(-1),
      /jimlunsford\.com\/work-with-jim\/.*jimlunsford\.com\/contact-jim-lunsford\//,
    );
  },
};

// One wrong copy for each check, so no check passes by finding nothing.
const wrong = {
  sections: ['## Status\n', '## Release Status\n'],
  titleCase: ['## Run It\n', '## Run it\n'],
  dashes: ['Live website:', 'Live website \u2014'],
  wording: ['this project.', 'this project. Open to work.'],
  version: [`version:** ${pkg.version},`, 'version:** 9.9.9,'],
  commands: ['npm run preview', 'npm run missing'],
  links: ['docs/PRODUCT-DOCTRINE.md#refusals', 'docs/PRODUCT-DOCTRINE.md#missing'],
  images: ['width="384"', 'width="300"'],
  maintainer: ['- **[Free Country]', '- **[Another Country]'],
};

for (const [name, check] of Object.entries(checks))
  test(`README ${name}`, () => {
    check(readme);
    const [from, to] = wrong[name];
    assert.ok(readme.includes(from), from);
    assert.throws(() => check(readme.replace(from, to)));
  });
