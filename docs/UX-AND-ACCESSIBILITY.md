# UX and accessibility

Baseline: [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). This is a target and release gate, not a claim of certification. Automated checks cover only part of accessibility.

## Interaction

Current scope, November 28, 2026: four-framework learning, illustrative practice, the optional memory-only PERIOD Standard Card, About/privacy, and complete static readings. Retired six-tool workflows and Saved Work are historical.

Teach before asking when context improves the answer. Keep the lesson close to its question. Ask one meaningful decision at a time in real workflows. Optional reflection must be clearly optional. Avoid forced positivity, shame, identity labels, or interpreting non-completion as failure. Users can revise, defer, or leave. Progress describes steps, never personal quality.

Challenge a behavior or assumption with a useful question. Do not challenge a person's worth. A real constraint is not automatically an excuse. Ownership is not control over other people. Support can be a deliberate action, not a failure of agency.

## Accessible foundations

- Native links, buttons, inputs, labels, headings, lists, and landmarks.
- Skip link; visible keyboard focus; deliberate route-heading focus; no keyboard traps.
- Label every field, associate instructions and errors, focus the invalid field, and announce errors and copy status.
- Progress expressed in text with `aria-current="step"`; no color-only state.
- Body text contrast at least 4.5:1, large text at least 3:1; visible control boundaries and focus.
- Touch controls generally at least 44 CSS px tall; WCAG minimum target exceptions must be considered for inline text links.
- Support 320 CSS px viewport, 200% text enlargement, 400% browser zoom/reflow, portrait/landscape, reduced motion, and forced colors.
- No time limit; no automatic advancement. Any later timer must be optional, pausable, and unrelated to scoring or auto-completion.
- Output text selectable and readable with a screen reader; print in monochrome with predictable headings.

## Mobile

A single-column question with lesson and action controls nearby. No hover dependency, wide comparison table, persistent large sidebar, or tiny navigation. Stack option comparisons into cards. Keep the output useful on a phone and printed page. Use readable 16px-plus input text to avoid mobile auto-zoom. Long unbroken answers wrap.

## Visual direction

The [UI Design Standard](UI-DESIGN-STANDARD.md) governs visual language for all current and future user-facing work. Apply its information-value test and review requirement while preserving the accessibility foundations above.

Typographic wordmark, warm off-white canvas, dark evergreen text/actions, muted green surfaces, restrained borders, generous spacing, and clear hierarchy. Self-hosted Source Serif 4 and Source Sans 3, local Latin subsets, full-font fallbacks, and system fallbacks avoid third-party font requests. Preserve font license notices and native-reading layout stability. Native form controls are polished without replacing their semantics. No motivational imagery or complex logo system.

The homepage introduces the four frameworks and offers clear entry into each. Keep About, Privacy & source, books, and complete reading access understandable. Production is live and has no staging banner. Local staging presentation retains test status; `dev.onlyempowerment.com` is retired. Source attribution remains readable without taking over the learning.

## Validation

Run axe against all shell routes, framework lessons, illustrative practice, the Standard Card, and static readings, and removed/unknown-route recovery, desktop/mobile layouts, keyboard skip/nav/form/copy flow, associated errors, back/forward, no horizontal overflow, reduced motion, and long-answer print checks. Include manual screen-reader review with VoiceOver/Safari or NVDA/Firefox when accepting substantial interaction changes. Record actual evidence and remaining limits; this documentation update does not claim a new device or assistive-technology certification.

## Presentation boundary

`OE_PRESENTATION` selects `staging` (the local default) or `production` at build time. Both modes retain the same learning, privacy, and source behavior. Native teaching fallback and `/read/*.html` editions must remain readable and printable without JavaScript. The optional local reading-navigation script does not replace native links or make teaching script-dependent.

Keep retired tool fragments unavailable with useful educational navigation, and unknown routes recoverable. Verify keyboard-initiated heading focus, Back/Forward, modified link activation, and native fragment reloads alongside asynchronous framework loading. Do not turn retired preview/Saved Work routes into current entry points. See [testing](TESTING.md) for actual CI tiers and [UI Design Standard](UI-DESIGN-STANDARD.md) for visual rules.
