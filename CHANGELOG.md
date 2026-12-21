# Changelog

## Footer credit line, 2026-12-21

- The footer's copyright line now carries the site's registration year, 2025: `Copyright © 2025 Jim Lunsford. Software and educational adaptations: AGPL-3.0-or-later. Published books: all rights reserved.`
- `A Phoenix 2:33 LLC Project.` moved to its own paragraph (`.founder-credit`), so it starts on its own line at every width and never wraps after "A". Links and the footer's classes are unchanged; the new paragraph takes the copyright line's styles.
- The README and `COPYRIGHT` keep 2026: that is the software's year, not the site's. Package version stays `1.0.0`; the installed commit changes.

## Copyright notice, 2026-12-21

- The footer's copyright line now carries the year: `Copyright © 2026 Jim Lunsford. Software and educational adaptations: AGPL-3.0-or-later. Published books: all rights reserved. A Phoenix 2:33 LLC Project.` Markup and links are unchanged.
- The README's License section carries the credit line, `A Phoenix 2:33 LLC Project.`, linked to phoenix233.com.
- Package version stays `1.0.0` (the production build requires it); the installed commit changes. Past footer text in `tests/fixtures/` is history and is untouched.

## Vite 8.4.5, 2026-12-21

- Raised the development dependency `vite` from 8.3.5 to 8.4.5 for GHSA-p4f5-76q4-ffq7, which `npm audit` now reports as critical. The advisory concerns Vite's network-exposed development server. The production site is a static build and runs no Vite server, so the live site was not exposed.
- No application code, copy or presentation changes. The production build still reports version `1.0.0`.

## 1.0.0 production launch and follow-up, 2026-11-28

- Launched the four-framework site at `9ffca83d6f1629b4b56d6dfdf814bcafa242e239`, with complete static readings, source/checksum metadata, public crawling, and a branded HTTP 404.
- Added editorial refinements, the About page, contact email, canonical metadata, a sitemap, and the static About reading edition. The production sitemap now contains 15 URLs.
- Split CI into desktop/mobile Chromium PR and main gates, with full browser projects on manual, weekly, and tag runs; retired redundant historical test suites while keeping active coverage and its support files.
- Deployed mobile startup improvements at `044a577f3c8188b610264f704f6ec21019093cd7`: lazy framework loading, local Latin font subsets with full-font fallbacks, reading CSS minification, and improved asset caching/compression. Owner-reported mobile PageSpeed: 97 at this checkpoint, not a fresh measurement for this entry.
- Retired `dev.onlyempowerment.com`. Local staging presentation builds remain part of CI. Updated current documentation to reflect production; this documentation change does not itself deploy new bytes.

Earlier entries below retain their original candidate status and evidence. They are historical records, not the current production state.

## Work 20 candidate: Empowerment

- Implement the approved standalone Empowerment lesson with the founder's integrated accountability refinement.
- Add the native three-reply Mara/Dev conversation, complete script-free reading and all-reply printing.
- Advance bounded navigation to six full lessons while preserving existing lessons, Standard Card drafts and legacy work.
- Add focused copy, agreement, accessibility, privacy, reading, print and regression evidence. Feature-branch review only; no deployment or merge.

## 1.0.0-rc.3 (development candidate, untagged)

- Correct lesson availability after Discipline staging: the Standard Card links to the Discipline lesson, and Ownership's connected-Code view and reading fallback identify all five full lessons while keeping Empowerment orientation only.
- Correct analytics/privacy doctrine following hands-on rc.2 review: Google Analytics is selected for future minimal production site and product analytics.
- Update Home and Privacy & Source wording to distinguish production intent from current staging, which still sends no analytics.
- Keep private tool answers, Saved Work, artifact contents, copied text and all other user-authored private content excluded from analytics.
- Add canonical `docs/ANALYTICS-POLICY.md`, align current normative documentation and preserve historical acceptance evidence.
- Add focused policy/copy regression guards; retain current privacy/network/CSP tests.
- Patch only the development-only transitive `source-map-js` lock resolution from 1.2.1 to 1.2.2 for GHSA-68fv-2mgg-jv7q; direct dependency versions remain unchanged.
- No analytics implementation, dependency, CSP relaxation, consent UI, rc.3 tag, GitHub Release, or deployment is added. Immutable rc.2 remains unchanged.

## 1.0.0-rc.2 (development candidate, untagged)

- Refine visual language following hands-on rc.1 review; no new feature.
- Remove redundant decorative eyebrow/kicker labels site-wide, non-semantic card/conceptual indices, duplicate lesson numbering, and redundant CTA pills inside linked tool cards.
- Rebalance heading, card, artifact and Saved Work spacing; retire unused label APIs, wrappers and CSS while preserving meaningful progress, metadata and status.
- Establish `docs/UI-DESIGN-STANDARD.md`, integrate it into development/UX guidance and the documentation index, and guard known retired patterns with a focused structural regression check.
- Preserve product behavior, artifact data, privacy, dependencies and the immutable rc.1 tag. No rc.2 tag, release or deployment is created.

## 1.0.0-rc.1 (proposed release candidate, not yet tagged)

- Freeze the six accepted tools for final acceptance: Decision Room, Next Move, Build a Standard, Reset, Rebuild Map, and Do It Now.
- Retain local-first, private-by-design operation: no account, AI service, analytics, or server answer storage; explicit local saves, copy/print, and scoped deletion.
- Saved Work supports Decision Records, Execution Cards, Personal Standards, Reset Plans, Rebuild Maps, and Action Records. Retain reviewed Decision Room and Rebuild Map handoffs to Next Move, Next Move to Do It Now, and read-only saved-standard selection in Reset/Rebuild Map.
- Include A1 Firefox 115 startup compatibility when Intl.Segmenter is absent, preserving authored Unicode with a code-point fallback.
- Include A2 explicit staging/production presentation, current six-tool wording, accurate privacy copy, and removal of obsolete preview/fallback scaffolding.
- Establish matching immutable version/tag validation, distinct production and staging artifacts with independent checksums, and independently pinned staging identity.
- Production has not launched. Human accessibility/device acceptance and production hosting/cutover remain pending. This source preparation creates no tag, GitHub Release, or deployment.

## 0.1.0-dev.7 (Phase 7 accepted development state)

- Complete route title, heading focus and scroll reset during the DOM commit so delayed navigation focus cannot interrupt immediate form input.

- Add Do It Now: known action, factual begin gate, explicit Started state, optional bounded in-memory timer, actual result and editable Action Record.
- Add user-reported Completed, Partial and Blocked statuses, portable copy/print and explicit local saving.
- Activate reviewed Next Move handoff with editable/excludable references and existing-work protection.
- Extend Saved Work, shared quota, scoped deletion and tab synchronization to six artifact types without migrating earlier records.
- Add source-governed lessons and privacy, storage, accessibility and browser regression coverage. No dependencies, production release or tag.

## 0.1.0-dev.6 (Phase 6 candidate)

- Rebuild Map: seven working stages, editable nine-section artifact, Status: Mapped, exact copy and browser print.
- Explicit read-only saved Personal Standard selection with standalone statement snapshot and clean unclear-standard pause.
- Five-artifact Saved Work with existing explicit saving, global limits, scoped deletion and cross-tab protection.
- Optional editable/excludable in-memory Situation/Action preview into the full Next Move workflow, with existing-work replacement confirmation.
- Governed doctrine adaptations and regression coverage. Draft PR #8 remains unmerged for owner review. Do It Now and production remain outside this phase.

## 0.1.0-dev.5 (Reset candidate, unmerged)

- Add seven-stage Reset and standalone Planned Reset Plan with editable artifact review, copy, print and explicit local saving.
- Allow explicit read-only saved Personal Standard selection or manual standard entry; pause to Build a Standard when the line is unclear or needs review.
- Require renewed standard-validity confirmation after any standard snapshot edit. Source standards remain untouched and plans survive their removal.
- Extend Saved Work, global record limit, scoped deletion and cross-tab stale-write protection to four artifact types without migrations or dependency additions.
- Add Reset model, browser, privacy, security, accessibility and regression checks. Staging review and owner approval remain gates.

## 0.1.0-dev.4 (Phase 4 candidate)

- Build a Standard: user-owned line, reason, keeping/violating behaviors, structure, deliberate adaptation, non-negotiation and correction.
- Artifact-shaped editable review and Personal Standard with Status: Set, exact copy/fallback, and print.
- Explicit versioned local saving; three-type Saved Work; compatible shared 50-record limit and deletion/synchronization.
- Source-governed lessons from live PERIOD and standards doctrine; new unit/browser acceptance coverage.
- Correct current README/product availability without rewriting historical acceptance. No dependencies, automatic handoff, production release, or merge.

## 0.1.0-dev.3 (Decision Room candidate)

- Apply the owner-approved generic staging notice: “Current tools are staged for development and review. Not a production release.”

- Add two-to-four-option Decision Room with six distinct PERIOD lenses, practical tradeoffs and reversibility, visible uncertainty, legitimate pauses and an explicit user-owned choice.
- Add editable, portable Decided Decision Records with copy fallback, multi-page print and explicit versioned local saving.
- Extend Saved Work and deletion across both artifact types while preserving existing Execution Cards and the global 50-record limit.
- Add optional editable/excludable in-memory handoff into Next Move with protection for existing work and full receiving validation.
- Keep production untouched and the feature PR draft pending product review. No new dependencies.

## 0.1.0-dev.2 (Phase 2 candidate)

- Implement Next Move with concise lessons, readiness/blocker pauses, editable review and a Planned Execution Card.
- Preserve user wording and memory during internal navigation; add plain-text copy with manual fallback and monochrome multi-page print.
- Add explicit device-only artifact saving, schema validation, saved-card editing/deletion, all-version local deletion and cross-tab synchronization.
- Add behavioral, privacy, security, storage and four-browser accessibility regression coverage.
- Keep the other five tools unavailable. Staging product review is required before merge; production remains untouched.

## Unreleased, 0.1.0-dev.1

- Establish the product doctrine, four-framework mapping, six-tool responsibilities, privacy model, architecture, accessibility and release standards.
- Add a responsive application shell, tool outlines, approach and privacy pages.
- Add a limited in-memory workflow preview with validation, clear, edit, copy and print.
- Add source/version metadata, checksums, unit/privacy guards and cross-browser CI foundation.
- No complete tools, local saved responses, production release, or apex cutover.
- Adopt AGPL-3.0-or-later with explicit owner approval on 2026-09-16; distribute the license and copyright notice and link the license and corresponding source in the application.
