# Only Empowerment

**Free education for putting values, rebuilding, discipline, and execution into daily life.**

[Only Empowerment](https://onlyempowerment.com/) brings together four frameworks by [Jim Lunsford](https://jimlunsford.com/). Read the teaching, explore worked examples, and use optional practice without an account.

| Framework | Focus | Interactive entry |
| --- | --- | --- |
| The PERIOD Code | Ownership, Purpose, Resilience, Integrity, Discipline, and Empowerment | [Open PERIOD](https://onlyempowerment.com/#/period) |
| How to Rebuild Yourself | Standards, structure, repeated action, and evidence | [Open Rebuild](https://onlyempowerment.com/#/rebuild) |
| The Discipline Loop | Understand the loop and explore choices under pressure | [Open the Loop](https://onlyempowerment.com/#/loop) |
| Pure Execution Mode | Carry a sound decision through a guided workshop | [Open Execution](https://onlyempowerment.com/#/execution) |

## Production checkpoint, November 28, 2026

The live site uses production build `044a577f3c8188b610264f704f6ec21019093cd7`, package version `1.0.0`. Its sitemap contains 15 URLs: the homepage and 14 static reading pages. The owner reported a mobile PageSpeed score of 97 at this checkpoint; it is a measurement snapshot, not a guaranteed score or a new measurement performed for this documentation update.

`dev.onlyempowerment.com` is retired. The repository still supports a local staging presentation for regression checks; it does not imply an available staging host. Later documentation commits do not change the live build identity. See the [changelog](CHANGELOG.md) and [production build procedure](docs/PRODUCTION-BUILD.md).

## Architecture and reading access

Preact, TypeScript, and Vite produce a static site with no server application runtime or database. The single-page application (SPA) uses hash routes and loads framework modules on demand. The root document includes native teaching fallback content, and complete reading editions are generated at `/read/*.html` with their own titles, descriptions, and canonical URLs. Start at the [reading index](https://onlyempowerment.com/read/index.html).

Teaching remains available without JavaScript. Static readings can use the small optional local navigation script, but do not require it to read or print. Hash routes are not separate sitemap entries. Fonts and other runtime assets are hosted by this site. The production build includes a branded 404, `robots.txt`, `sitemap.xml`, source metadata, and SHA-256 checksums.

## Privacy

No accounts, tracking, analytics, cookies, AI service, or answer-submission endpoint. Interactive choices and the optional PERIOD Standard Card draft stay in tab memory, not browser storage. Reloading or closing the tab clears that memory. Individual examples also reset when you leave them; the Standard Card draft survives ordinary in-site navigation in the same tab. Copy and print are explicit user actions.

Ordinary requests download site assets and expose connection information to hosting systems. Operational logs, clipboard copies, PDFs, browser recovery, and device backups have their own retention and privacy limits. No answer content is added to external links.

The retired six-tool application is preserved in Git history. Current startup and navigation do not read its saved records. A separate confirmed deletion control removes only historical `oe:` storage keys on the current origin, without reading record values or removing unrelated storage. The [privacy architecture](docs/PRIVACY-ARCHITECTURE.md) describes these boundaries. The retained [analytics policy](docs/ANALYTICS-POLICY.md) records conditions for any separately approved future change; no analytics integration is active or authorized by this documentation.

## Develop and verify

Use Node 24 and npm:

```sh
npm ci
npm run dev
npm run check
npm run format:check
npm test
npm run build
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
```

Plain `npm run build` produces the local staging presentation. From a clean accepted checkout, build production with `OE_RELEASE_BUILD=1 npm run build:production`. Neither command deploys the site.

PR and main CI runs use desktop and mobile Chromium. Manual, weekly, and tag runs use all four Playwright projects, including Firefox and WebKit. A verification job runs unit/build and focused production browser checks; four browser shards exercise the staging presentation locally. The obsolete live-staging option must remain disabled.

See [development](docs/DEVELOPMENT.md), [testing](docs/TESTING.md), [release guidance](docs/RELEASE-STANDARD.md), [contributing](CONTRIBUTING.md), and [security](SECURITY.md). Deployment uses an independently verified production artifact and the manifest-based procedure in [PRODUCTION-BUILD.md](docs/PRODUCTION-BUILD.md), with explicit activation approval and rollback.

## Documentation and history

This README and the current sections of the linked operating guides describe the four-framework site. Dated phase, work, and batch records describe their original checkpoints, including retired tools and former staging operations. Their hashes and evidence are historical, not instructions to restore those deployments.

Some historical-looking files remain active inputs: `docs/work53-source/` supplies Rebuild reading content, and preservation manifests, editorial mappings, test helpers, and fixtures still have consumers. Do not remove them based on names alone.

## License

Copyright (C) 2026 Jim Lunsford. A [Phoenix 2:33 LLC](https://phoenix233.com) Project.

Original application code, build and test code, repository documentation, and the concise lesson adaptations included here are licensed under the **GNU Affero General Public License, version 3 or later (AGPL-3.0-or-later)**. See [LICENSE](LICENSE) and [COPYRIGHT](COPYRIGHT).

Linked framework articles on JimLunsford.com remain under their existing terms. This software license does not grant a trademark license or imply endorsement by Jim Lunsford. User-created answers and exported records remain the user's work.

Third-party components retain their own licenses and notices. See [third-party notices](THIRD_PARTY_NOTICES.md).
