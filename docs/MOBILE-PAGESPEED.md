# Mobile PageSpeed investigation

Date: November 28, 2026. Branch: `perf/mobile-pagespeed`.
Base: `09403c97d31b64ce6bd5ad45e171b9478fc8c910`, the latest main when work started.
Scope: local implementation and verification. No push, merge, deployment or live nginx change.

## Findings and implementation

The original production entry eagerly imported every framework: 478,572 bytes of JavaScript before compression. Homepage text also shared modules with the complete Rebuild, Loop and Execution teaching. The new entry loads only the shell and homepage; named framework modules load when requested. Application-owned Standard Card, Ownership and Purpose sessions remain in memory across route changes. The router commits the destination only after its module resolves, so heading focus, titles and scroll restoration apply to real content. A superseded load cannot replace a newer route. A failed initial module leaves complete native teaching visible. A failed later load preserves private work and offers a new-tab recovery link, including in WebKit, which can cache failed module imports.

The original WOFF2 files ranged from 79,940 to 157,348 bytes. Six checked-in Latin subsets retain original glyph metrics and outlines, with the original files available for characters outside their Unicode ranges. The subsets have new internal family names, OE Reading Sans and OE Reading Serif, under the same OFL. Their URLs contain content hashes. Generation verifies retained codepoint coverage and advance widths, and a second generation reproduced all six files byte for byte. The homepage remains pixel-identical at 390px and 1440px after fonts settle.

The interactive CSS was already minified. Its existing cascade and full first-load stylesheet remain intact because the complete no-JavaScript fallback needs those rules. Generated `/read/*.css` assets bypassed that minifier; they now pass through Lightning CSS with the same supported browser targets. Lightning CSS 1.33.0 was already present through Vite and is now declared directly, without upgrading dependencies. The existing Rebuild reading preload points to the equivalent smaller regular fonts. Trial homepage font preloads delayed first paint under throttling, so the final homepage uses normal CSS font discovery with `font-display: swap`.

No content images or external image requests were found. The only image is the existing small SVG favicon with a viewBox. No image substitution, resizing or visual changes were necessary.

Live HTTP inspection confirmed gzip for the original entry JS, one-year caching for hashed JS/CSS, and `no-cache` for original fonts. The repository nginx template now uses gzip level 5, one-year caching for content-hashed subsets and one-day caching for unversioned original fonts. WOFF2 remains compressed in its native format. The use of `expires` retains inherited security headers. A local nginx 1.28.0 check validated syntax, gzip, font caching, missing-file 404 responses and inherited CSP/nosniff headers. All 21 generated JS/CSS files were served through its asset allowlist.

Two integration details are enforced: chunk names use only characters accepted by the existing production asset location, and the HTML does not preload JS modules when scripting may be disabled. Native ESM imports load the runtime when enhancement runs; dynamic route dependencies still load on demand. The fetch-based modulepreload polyfill is disabled so unsupported preload implementations cannot violate `connect-src 'none'`; a build assertion checks every emitted JS file.

## Exact files

| Area | Exact files | Bottleneck addressed | Status |
| --- | --- | --- | --- |
| Route loading | `src/main.tsx`, `src/use-route.ts`, `src/route-loading.ts`, `src/route-metadata.ts` | Unused framework JavaScript and asynchronous focus/history safety | Implemented |
| Isolate unchanged homepage and teaching dependencies | `src/FrameworkHome.tsx`, `src/Privacy.tsx`, `src/Rebuild.tsx`, `src/framework-summaries.ts`, `src/framework-home-content.ts`, `src/execution-content.ts`, `src/loop-content.ts`, `src/loop-state.ts` | Teaching content unnecessarily retained in the homepage dependency graph | Implemented |
| Fonts and reading preload | `src/period.css`, `scripts/subset-fonts.py`, `scripts/font-subsets.json`, `scripts/standalone-reading.ts`, `THIRD_PARTY_NOTICES.md` | Oversized font downloads; preserve glyph coverage and reading alignment | Implemented |
| Build and minification | `vite.config.ts`, `package.json`, `package-lock.json` | Unminified reading CSS and chunk delivery compatibility | Implemented |
| Compression and caching | `ops/nginx-static.conf` | Repeated font transfers and text compression | Implemented |
| Validation | `tests/analytics-policy.test.mjs`, `tests/artifact-provenance.test.mjs`, `tests/audit-a-preservation.mjs`, `tests/browser/mobile-performance.spec.ts`, `tests/browser/lesson-transitions.spec.ts`, `tests/browser/visual-cohesion.spec.ts`, `tests/fixtures/mobile-performance-changes.json`, `tests/mobile-performance-preservation.mjs`, `tests/mobile-performance.test.mjs`, `tests/seo-preservation.mjs` | Guard public route coverage, memory-only state, fallback behavior and exact source preservation | Implemented |
| Evidence | `docs/MOBILE-PAGESPEED.md`, `docs/mobile-pagespeed-measurements.json` | Reviewable findings, exact file inventory and reproducible measurement details | Recorded |

New derived font files:

- `public/fonts/OEReadingSans-Bold.latin.b17421a7a049.woff2`
- `public/fonts/OEReadingSans-Regular.latin.2314b40b9dd6.woff2`
- `public/fonts/OEReadingSans-Semibold.latin.f56259b5bc11.woff2`
- `public/fonts/OEReadingSerif-It.latin.f3562bad8cdc.woff2`
- `public/fonts/OEReadingSerif-Regular.latin.f30150842c3a.woff2`
- `public/fonts/OEReadingSerif-Semibold.latin.cbe996c45d4c.woff2`

Lighthouse can still report unused CSS on the homepage because the full native reading and other routes require those rules. This change does not claim to eliminate every audit suggestion.

## Measurement method

Measurements use local production builds served with identical gzip level 5 and no-cache responses, Chromium, Lighthouse 13.6.0, a fresh browser profile per run, Lighthouse mobile defaults, and actual DevTools network/CPU throttling. These are controlled lab comparisons, not a live PageSpeed Insights or CrUX result. Network latency, TLS, real server load and device hardware can change the live result. No score guarantee is implied.

The early default simulated runs varied considerably for the baseline, including LCP from about 1.05 to 5.11 seconds. They were used diagnostically, not selected as the final improvement claim. The final table uses the median of paired throttled runs.

| Metric | Baseline median | Candidate median |
| --- | ---: | ---: |
| FCP | 1.96 s | 1.79 s |
| Speed Index | 2.22 s | 1.89 s |
| LCP | 1.96 s | 1.79 s |
| Total blocking time | 34.3 ms | 4.3 ms |
| CLS | 0.0065 | 0.0066 |
| Total transferred bytes | 774.6 KiB | 238.8 KiB |
| Unused JavaScript warning | 29 KiB estimated savings | No warning |

Initial JavaScript falls from 478,572 to 87,433 bytes (81.7%); gzip level 5 falls from 132,788 to 30,556 bytes (77.0%). Generated reading CSS falls from 656,245 to 532,166 bytes across eight stylesheets (18.9%). Both measured CLS values are around 0.0065; this is not a claim of zero font-swap movement. The favicon and content layout are unchanged.

All six individual runs, the exact throttling settings, browser identity, raw-report digests and candidate runtime-source digest are recorded in [mobile-pagespeed-measurements.json](mobile-pagespeed-measurements.json). Timing builds were made before the local commit; strict clean-source builds are checked separately.


## Verification

- Unit tests: 99 passed.
- Type checking and formatting: passed.
- Staging and production builds: passed, including independent manifest/provenance tests for both presentations.
- Full staging browser pass: 1,084 passed, 26 existing skips, and two Firefox test-readiness failures. Both failures selected or measured the native fallback while asynchronous enhancement was completing. The tests now wait for the actual enhanced lesson without removing any geometry, focus, reflow or accessibility assertions.
- Final corrected-spec verification: all 64 tests in `lesson-transitions.spec.ts` and `visual-cohesion.spec.ts` passed across Chromium, mobile Chromium, Firefox and WebKit on the final staging bundle.
- Final production verification: all 72 tests in `mobile-performance.spec.ts`, `route-focus.spec.ts`, `csp.spec.ts`, `presentation.spec.ts` and `shell.spec.ts` passed across those four projects.
- The 26 unchanged skips are 12 deployed-staging-only checks and 14 browser-specific print/PDF cases. No test was removed or disabled by this change.
- All browser runs used Linux browsers or mobile emulation. WebKit used the available local GLES library; no application assertion was bypassed.
- nginx syntax, all 21 JS/CSS asset routes, font cache headers, gzip, inherited security headers and missing-file HTTP 404 behavior: passed locally.
- Font regeneration reproduced all six subsets exactly. Settled homepage screenshots at 390px and 1440px were pixel-identical to main.

A concurrent auxiliary rerun encountered a Chromium target crash under test load. It was stopped; the final 64-case rerun was performed without the full suite competing for resources and passed. Performance measurements were also taken without concurrent browser tests.

Static reading comparison preserves all main teaching text. The Privacy reading's only textual difference in the pre-commit comparison was its truthful dirty-build source notice. Existing behavioral, privacy, CSP, accessibility, no-JavaScript, print and reading-parity tests remain enabled. Historical byte guards are adapted through an exact inverse-diff fixture; unknown source changes still fail. The privacy source assertion follows the unchanged page into its extracted module.

To regenerate fonts outside the normal build:

```sh
python -m venv /tmp/oe-font-subsets
/tmp/oe-font-subsets/bin/pip install 'fonttools[woff]==4.61.1' 'brotli==1.2.1' 'zopfli==0.4.3'
/tmp/oe-font-subsets/bin/python scripts/subset-fonts.py
npx prettier --write src/period.css scripts/font-subsets.json
```

The normal npm build uses the checked-in subsets and needs no Python tooling. The original fonts and license texts remain intact.

## Handoff

Push requires Jim's approval. A later deployment must include every file in the new build manifest, including all lazy chunks and subsets. Apply the reviewed nginx template through the normal deployment workflow to enable the new cache/compression behavior. The local changes have not altered production. Recheck live PageSpeed Insights after an approved deployment.
