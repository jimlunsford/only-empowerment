# Development

## Current workflow, November 28, 2026

Only Empowerment is the live four-framework static site described in [README](../README.md). The live site's [build.json](https://onlyempowerment.com/build.json) names the exact commit it runs. Start new work from verified remote main, which may be ahead of the live commit. `dev.onlyempowerment.com` is retired.

Use Node 24 (`.nvmrc`), npm, and the committed lockfile. Keep credentials, real private responses, and infrastructure records out of Git. Tests and review captures use synthetic inputs.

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

The restrictive CSP can block development HMR. Review shipped behavior with a build and `npm run preview`; do not weaken production CSP to enable HMR. Playwright serves the built output locally on port 4173. `npm run verify` runs unit tests, a build, and all configured browser projects; it does not include formatting or dependency audit.

## Presentation and production builds

`npm run build` defaults to the staging presentation, with noindex. `npm run build:production` selects production; `npm run build:staging` selects staging explicitly. Only `OE_PRESENTATION=production|staging` is accepted. Presentation is independent of optimization, package version, and `OE_RELEASE_BUILD`.

Staging is a local test mode, not a live host requirement. PR/main CI selects desktop and mobile Chromium; manual, weekly, and tag runs include Firefox and WebKit. Both presentation modes are built, with focused production browser checks and four shards for the staging regression suite. See [testing](TESTING.md). Leave the retained `verify_staging` workflow input false.

For deployable production bytes, commit source first, use a clean accepted checkout, and run:

```sh
npm ci
OE_RELEASE_BUILD=1 npm run build:production
```

In PowerShell set `$env:OE_RELEASE_BUILD='1'` and `$env:OE_PRESENTATION='production'`, then run `npm.cmd run build`. Each build clears `dist`; preserve any accepted artifact before building another mode. See [production build and deployment](PRODUCTION-BUILD.md).

An untagged accepted build truthfully records `tag: null`. `OE_RELEASE_TAG` and `npm run check:release` are for an independently authorized matching tag, not ordinary untagged development. Do not invent or move tags to make metadata appear newer. The app requires no runtime secrets; `VITE_*` values are public client data.

## Structure and source boundaries

| Area | Current responsibility |
| --- | --- |
| `src/` | Four frameworks, lazy route loading, shared navigation, About/privacy pages, memory-only practice and Standard Card, styles |
| `scripts/` | Static readings/fallbacks, SEO/sitemap, source identity, manifests, release validation, source/font generation |
| `docs/work53-source/` | Active Rebuild HTML/CSS source inputs, not disposable reports |
| `public/` | Local fonts and licenses, favicon, branded 404, optional reading navigation |
| `tests/` | Behavioral, privacy, accessibility, reading, provenance, deployment, SEO, and performance coverage with active support fixtures |
| `.github/workflows/ci.yml` | One verification job followed by four browser shards, selected by event tier |
| `ops/` | Current manifest synchronizer/Nginx template plus clearly historical pinned deployment helpers |

The application is Preact + TypeScript + Vite, served as static files with no Node/PHP application server or database. Keep exact dependency versions and review lockfile changes. Historical helper and fixture names do not establish that they are unused. Preserve full Git history for tests that inspect baseline commits.

## Contribution and privacy rules

Use short branches and PR review. Explain resulting behavior, source fidelity, privacy, accessibility, and verification. Read the [UI Design Standard](UI-DESIGN-STANDARD.md) before changing a user-facing component. Main is accepted source; it does not trigger an automatic deployment.

Current behavior has no analytics, tracking cookies, answer submission, AI service, or persisted drafts. No raw HTML injection or user-controlled network links. The [Analytics policy](ANALYTICS-POLICY.md) retains explicit approval, fixed event allowlist, privacy/CSP review, synthetic private-marker tests, and prohibited-feature boundaries for any future proposal; it does not activate analytics or authorize preemptive CSP allowances.

## Historical implementation notes

Everything below is retained as the original six-tool development record. Module names, candidate versions, staging instructions, and present-tense claims below are historical; the current sections above control new work. Do not run the retired host verification.

## Next Move reference

`NextMove.tsx` owns explicit workflow transitions and transient UI. `next-move-model.ts` owns fields, validation, copy and the handoff contract activated in Phase 7. `next-move-lessons.ts` is the source-governed lesson registry. `local-cards.ts` confines localStorage access to a small artifact API; `use-local-work.ts` owns app-lifetime memory and cross-tab notifications. `SavedWork.tsx` exposes local records and deletion. `components/work.tsx` holds primitives proven by this tool.

Next Move was introduced at `0.1.0-dev.2`; the untagged development candidate is `1.0.0-rc.3`. No dependency was added. Node's built-in TypeScript stripping executes pure model/storage tests; imports for those modules include `.ts` and TypeScript explicitly permits those extensions in this no-emit build.

Normal PR/main verification has no staging or tag dependency. `OE_RELEASE_BUILD=1` still requires clean source without requiring a tag. For intentionally tagged builds, run `npm run check:release` and set `OE_RELEASE_TAG` to the independently authorized immutable tag matching the package version; Vite repeats the strict check and derives metadata from Git. The rc.3 development branch is untagged; do not reuse or move the immutable rc.2 tag for its changed source. An untagged PR build truthfully records `tag: null`. Never synthesize tag metadata.

Optional deployed verification requires independently supplied `OE_STAGING_COMMIT` and `OE_STAGING_VERSION`; tagged RCs also require `OE_STAGING_TAG`. The manual workflow inputs are `staging_commit`, `staging_version`, and `staging_tag`, with no inferred SHA/version defaults. See [testing](TESTING.md) and the [RC procedure](RC-PROCEDURE.md) before any later deployment.


## Phase 5 Reset implementation

`Reset.tsx` owns workflow, read-only explicit Personal Standard selection and artifact review. `reset-model.ts` defines the seven-field plan, validation and exact-standard validity invariant. `reset-lessons.ts` records current governed lessons. `local-resets.ts` extends explicit storage without migrating old schemas. App-lifetime Reset state and cross-tab checks stay in `use-local-work.ts`. The proven grapheme-safe text renderer is shared through `components/artifact-text.tsx` without changing Personal Standard rendering. Version `0.1.0-dev.5`; no dependency additions.
