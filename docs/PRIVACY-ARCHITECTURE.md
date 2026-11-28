# Privacy architecture

## Current four-framework contract, November 28, 2026

Production at `044a577f3c8188b610264f704f6ec21019093cd7` has no accounts, tracking, analytics, cookies, AI service, answer-submission endpoint, or server-side answer storage. The public privacy copy is shared by enhanced and static reading pages. Fonts and runtime assets are hosted locally. `dev.onlyempowerment.com` is retired.

The optional PERIOD Standard Card keeps its draft in application memory during ordinary in-site navigation in the same tab. Reload/close discards it. The Discipline Loop example and Pure Execution Mode workshop use fixed illustrative choices, not personal answer fields; resetting, leaving the relevant experience, or reloading discards those choices. Other optional learning interactions remain in the page. No current draft or practice result is saved to localStorage, sessionStorage, IndexedDB, or a service worker.

| Data or action | Current boundary |
| --- | --- |
| Standard Card draft and interactive choices | Tab/page memory only, with the lifetimes described above |
| Routes | Public navigation identifiers, never authored answers or private choices |
| Static assets | Ordinary same-origin downloads and browser HTTP caching; no answer payloads |
| Copy, print, PDF | Explicit user actions; downstream clipboard/OS/printer/file copies are outside app deletion |
| External links and contact email | User-initiated navigation or mail action; no answer content added automatically |
| Operational request logs | Connection metadata such as IP and paths; host/provider/backup retention is separate |
| Residual records from retired tools | Untouched on startup/navigation; only a separate confirmed deletion can remove old keys |

## Legacy storage deletion

The retired six-tool application and Saved Work are not public features. Current code does not open, read, list, migrate, export, or automatically delete their records. After confirmation, the privacy control enumerates keys and removes only the `oe:` namespace on the current origin without reading record values. It preserves unrelated storage and reports failures. It is separate from clearing the current Standard Card draft.

Records remain tied to their original scheme, host, port, and browser profile. Retiring the dev host does not transfer or erase records in visitors' browsers. There is no server recovery or cross-origin/cross-device sync. Preserve `src/legacy-data-removal.ts`, the public-module boundary guard, and their tests.

## Network, hosting, and limits

Current builds retain local-only runtime assets and restrictive CSP, including `connect-src 'none'` and `form-action 'none'`. The browser still downloads application files, including lazy route chunks. Hosting requests expose ordinary connection information, but answers are not included by design. HTTP security headers and deployment verification remain important; source publication alone does not prove a trustworthy host.

No production log-retention duration is promised. The old staging log observations below do not establish current production, provider, or backup retention. App deletion cannot erase host logs, clipboard copies, PDFs, screenshots, browser recovery, or device backups. Memory-only operation is not encrypted storage or a secure-erasure guarantee; shared profiles, extensions, compromised devices, XSS, and compromised dependencies/hosting remain risks.

## Analytics policy and presentation modes

The retained [Analytics policy](ANALYTICS-POLICY.md) records a selected provider and strict conditions for any separately approved future integration. It does not describe an active service. Current public copy correctly says no analytics or tracking. Any change requires explicit approval, a fixed content-free event allowlist, privacy/CSP review, synthetic private-marker tests, and preservation of prohibited-data/features boundaries.

`OE_PRESENTATION=production` is used for the live site; `staging` remains the default local regression mode. Both preserve the same no-tracking and memory-only behavior. Staging-only banners/log wording are test-presentation content, not evidence of a running dev host. The historical live-staging workflow must remain disabled.

## Historical architecture and deployment observations

Everything below records the earlier implementation, including former storage schemas and the dated staging inspection. These historical present-tense descriptions do not apply to today's public site. Original evidence and hashes are retained; the current contract above supersedes operational assumptions below.

## Phase 1 baseline (historical)

No account, cookies, localStorage, sessionStorage, IndexedDB, service worker, server answer endpoint, database, analytics, advertising, session replay, third-party forms, remote fonts, or AI API.

The interaction preview stores its single response in component memory. Leaving the preview unmounts it. Refreshing discards app memory. Clear preview confirms and clears the response and generated card. Browser form restoration, page snapshots, extensions, or device-level capture can persist outside app control; do not promise secure erasure.

| Data | Location / lifetime | Network / deletion |
| --- | --- | --- |
| Response and sample card | In-memory component state until clear, route exit, or reload | No intentional transmission; clear removes app state |
| App JS/CSS/HTML/icon | Host and ordinary browser HTTP cache | Downloaded on visit; no private answers in assets |
| Build version, commit, checksums | Public static build | Public, non-personal metadata |
| IP, requested path, request metadata | Host/network operational systems | Ordinary requests expose these; exact retention is deployment-specific |
| Copied card | OS clipboard, possibly synced | Explicit user action; app cannot delete downstream copies |
| Printed card / PDF | Browser/OS/printer/file destination | Explicit user action; managed outside app |
| External links | GitHub or JimLunsford.com after user click | No answers in link; no-referrer policy |

## Data flow

Host → browser: static application assets. Browser memory → rendered DOM: local response and card. Browser memory → clipboard/print: only after the user acts. Browser → host: requests for static assets, never answer payloads by design. GitHub is the source/build platform, not an answer processor. Framework links are references, not embedded third-party content.

Production and staging are different origins and must never share browser storage or draft data. Saved work stays with its browser profile and origin. There is no cross-origin transfer, import/export feature, invisible migration, or syncing.

## Persistence design accepted in Phase 1 (implemented below)

Memory is default. Offer an explicit “Save on this device” action with a shared-device warning. Use a versioned `oe:` storage namespace and schema validation. Saved records persist until deletion, site-data clearing, browser eviction, or device loss. There is no guaranteed retention and no server recovery.

Before shipping saving, implement “Delete my local data” in the main privacy/settings surface and per-record delete. Explain exact scope, confirm, remove all app-owned versions/keys, clear current memory, synchronize deletion across open tabs, and verify removal. Do not use localStorage.clear() because it may remove unrelated data. Storage denial, quota limits, corrupted records, unknown versions, and migration failure must preserve user control and never report a false save or successful deletion.

Do not claim encryption at rest. Same-origin JavaScript and extensions may read browser storage. Encryption without a user-held secret does not solve a compromised application. IndexedDB is unnecessary for a few text artifacts; reconsider only when measured complexity warrants it.

## Telemetry and network rules

Analytics are not part of the current staging runtime. Production may use explicitly approved Google Analytics for minimal aggregate product/site measurement. Analytics must never receive user-authored tool content. Any analytics integration requires a documented privacy review, explicit CSP changes, a fixed event allowlist, and synthetic private-marker network tests. The [Analytics policy](ANALYTICS-POLICY.md) is canonical; historical phase records below describe the implementation tested at those checkpoints. Do not introduce fetch, XHR, sendBeacon, WebSocket, external fonts, third-party JS, remote images, reporting endpoints, or form submission without a documented need and privacy review. No free text in logs, error reporting, URLs, titles, or CI fixtures. Synthetic test inputs only.

Current staging and both presentation builds use CSP `connect-src 'none'`, `form-action 'none'`, `object-src 'none'`, and local-only scripts/styles/assets. This is defense in depth, not proof of no possible exfiltration. External navigation remains possible. Host headers must add frame-ancestors because HTML meta cannot enforce it. Development HMR may need a separate developer policy; test the production build for privacy behavior.

## Threat considerations

XSS can read memory or future saved records. Use framework-escaped text; forbid unsafe HTML, dynamic script evaluation, and user-controlled URLs. Public source cannot establish deployment integrity alone. Host compromise, supply-chain compromise, malicious browser extensions, shared devices, clipboard sync, print spooling, and screenshots remain limits.

A public build commit and checksums provide inspectable traceability, not cryptographic proof that the host is trustworthy. CI artifacts and an independently obtained release manifest enable meaningful byte comparison. Do not serve source repositories, `.env`, private backups, or deployment credentials from the web root.

## Audit gates

Inspect runtime source and dependencies; assert persistence access is confined to the explicit artifact service; capture browser requests while entering a unique synthetic marker; verify only local asset GETs and no marker in URLs/bodies; verify clear, route exit, reload, copy failure, text escaping, CSP and security headers. Inspect host logging and retention separately before publishing a complete infrastructure privacy statement. Automated tests cannot prove behavior of every device, extension, or compromised host.

## Observed staging host behavior, 2026-09-16

Staging is now deployed. The live browser matrix observed only same-origin static GET requests during synthetic answer entry, edit, clear, reload and navigation. No synthetic answer marker appeared in the captured URLs or request bodies. Cookies, localStorage, sessionStorage, IndexedDB, Cache Storage and service-worker registrations were empty in fresh test contexts. No analytics, AI, remote-font, third-party-script or form-processor traffic appeared. These are observed results for exercised paths, not a universal privacy proof.

The host has separate Nginx access and error logs. Its current shared logrotate policy runs daily, retains up to 14 rotated logs, compresses older logs and skips empty files. That is not a guaranteed 14-calendar-day erasure promise. Exact server-wide backup retention and any provider logs must be treated separately; no claim that every infrastructure copy disappears after 14 days is made. The established backup standard lists 7 daily, 4 weekly and 12 monthly snapshots, but this execution did not independently re-audit all backup exclusions or provider log retention. The application has no answer submission, so ordinary application use does not place answers in these access logs by design.

The unchanged foundation privacy page retains conservative language about deployment-specific logs. Current verified host details and remaining limits are recorded in STAGING-ACCEPTANCE-2026-09-16.md. Do not add a stronger deletion guarantee without its own infrastructure evidence.


## Phase 2 Next Move implementation

Default remains memory only. App-owned session state survives internal routes and browser Back between routes, but not reload/close. No draft saving, keystroke storage, account, cookie, sessionStorage, IndexedDB, service worker, analytics, AI, or answer request was added. Storage is read to display saved work; only a confirmed explicit Save action writes an artifact.

Each card uses `oe:execution-card:v1:<random-local-UUID-v4>`. JSON shape: `{schemaVersion:1,id,tool:"next-move",status:"Planned",card:{situation,action,start,obstacle,completion}}`. No timestamps, readiness reasons, analytics IDs, or abandonment history. IDs stay local. At most 50 app records may be created; unknown records count toward the bound. Fields are bounded per OUTPUT-ARTIFACT-STANDARD. Read validation checks object shape, schema, ID/key agreement, tool/status, every required field, lengths, and a 60,000-character serialized ceiling. Unknown/corrupt records remain untouched, are counted visibly, and can be removed by Delete my local data. No silent migrations.

Every save explains device/profile scope, inability to recover on another device, shared-profile visibility, site-data clearing, and no server transmission. It writes synchronously and reads back exact bytes before claiming success. Quota, denial, and verification failures produce an honest error while preserving current memory. Saved edits compare the original serialized record before writing; a changed or removed record is rejected. Storage is not a transactional multi-user database: simultaneous explicit saves can still race. There is no automatic write or recovery that restores deleted data.

Per-record deletion verifies the selected key is gone. Delete my local data removes every `oe:` key, including unsupported versions, verifies no owned keys remain, and clears current Next Move and preview state. Unrelated origin storage is preserved. Storage events and the same-origin `oe:local-data` BroadcastChannel update open tabs. A delete-all broadcast also clears unsaved sessions even when no key existed; where BroadcastChannel is unavailable, storage events synchronize saved-record deletion but cannot announce deletion of a completely memory-only session with no storage change. Visibility rechecks catch saved records removed while a tab was suspended. UI reports failures instead of promising erasure.

Staging and production are separate origins. There is no migration, import/export, cross-origin channel, or server sync. Clipboard/print/PDF/device backups remain outside app deletion. Restrictive CSP stays intact, including `connect-src 'none'`. The public runtime contains no request API, external submission, raw HTML rendering, or remote font/image/script dependency. Tests use synthetic content only.


## Phase 3 Decision Room candidate

Decision Room adds explicit `oe:decision-record:v1:` saving and a private two-field in-memory handoff into Next Move. The global 50-record bound remains shared across types. No Execution Card migration occurs. Deletion and tab synchronization now cover both tools. See DECISION-ROOM.md for exact schema, bounds and failure behavior.

## Phase 4 Personal Standards

Explicit `oe:personal-standard:v1:` saving extends the same model to a third artifact. Exact schema and bounds are in BUILD-A-STANDARD.md. No migration of Decision Records or Execution Cards. All three share the existing global 50-key limit. Delete-all clears all three sessions and all oe: keys, including unsupported schemas. Per-record deletion, stale-write checks, storage events, BroadcastChannel and visibility checks cover standards. No additional persistence, timestamps, tracking, network service or dependency. Existing simultaneous-write and browser-synchronization limitations remain.


## Phase 5 Reset Plan

Reset extends explicit saving to `oe:reset-plan:v1:<UUID-v4>`. Exact shape: `{schemaVersion:1,id,tool:"reset",status:"Planned",plan:{slip,standard,ownership,weakPoint,correction,structure,proof}}`. The standard is a statement snapshot. Saved-standard selection, reference content, source key, validity choices and review navigation remain memory-only. No draft history, miss counts, dates or timestamps, scores, diagnoses, analytics or network handoff. Read-only source selection never modifies a Personal Standard. All four artifacts share the 50-record limit, unsupported keys included. Existing scoped deletion, verified writes, stale-byte rejection, BroadcastChannel, storage events and visibility rechecks apply. The documented simultaneous-write and browser limitations remain unchanged. No migrations or dependency additions.

## Phase 6 Rebuild Map

`oe:rebuild-map:v1:` adds a fifth explicit artifact type using the same 50-record limit, validation/readback/stale-write rules and scoped multi-tab deletion. Only its nine authored sections are saved. Selected standard references and keys remain in memory; only the statement is snapshotted. Optional Next Move transfer previews two editable/excludable fields in memory, never URLs or requests, and protects existing Next Move work through replacement confirmation. REBUILD-MAP.md specifies schema and limits. No migrations, new persistence mechanisms, dependencies, analytics or behavior tracking.


## Phase 7 Action Record

`oe:action-record:v1:` extends explicit artifact storage to six types with the existing total of 50 app records. Schema and bounds are in DO-IT-NOW.md. Task, first action, Started and user-reported outcome/status are the only artifact content. Readiness, optional timer duration/start/deadline, handoff references and abandoned sessions stay in memory and are never automatically persisted. No timestamps in the artifact. Reviewed Next Move transfer stays same-tab and never carries content in URLs or requests. Existing readback, stale-write rejection, scoped deletion, tab synchronization and visibility checks apply. No migration, network API, analytics, AI, remote runtime dependency or CSP relaxation.
