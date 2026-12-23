# Release and deployment standard

## Current production lifecycle, November 28, 2026

Feature branch, reviewed PR and selected CI tier, accepted main, independently verified production artifact, explicitly authorized activation, and deployed verification. Main is accepted source, not an automatic deploy. Production is version `1.0.0`, and its [build.json](https://onlyempowerment.com/build.json) names the exact commit; later documentation commits do not relabel that installed build.

`dev.onlyempowerment.com` is retired. Local review and CI still build the staging presentation. The retained manual live-staging workflow option must remain false. Historical candidate exceptions below do not authorize recreating the host, rerunning old deployment scripts, or making infrastructure changes.

## Presentation and provenance

| Mode | Purpose | Indexing |
| --- | --- | --- |
| `production` | Live four-framework site with complete static readings and no staging banner | Homepage/readings allow indexing; robots includes the sitemap; branded 404 stays noindex |
| `staging` (default) | Local preview and CI regression presentation | Noindex/nofollow, robots Disallow, no indexable sitemap entries |

`OE_PRESENTATION` accepts only these two values. It does not select a server or deploy anything. Both modes preserve the same memory-only, no-tracking behavior. Each build clears `dist`, so preserve verified production bytes before building staging. Never substitute one mode's files or checksums for the other.

Use Node 24, `npm ci`, a clean accepted checkout, and `OE_RELEASE_BUILD=1 npm run build:production`. `build.json` records version, full commit, exact tag if present, dirty status, presentation, and public source URL. `SHA256SUMS` covers all other artifact files. Compare installed files with the independently accepted artifact, not merely a manifest downloaded from the same host.

Current CI uses desktop/mobile Chromium for PR/main and all four projects for manual, scheduled, and tag runs. One verification job preserves production output before rebuilding staging; four browser shards use that staging artifact locally. Preserve accepted application/evidence artifacts before their seven-day retention expires. See [testing](TESTING.md).

## Versions, tags, and release records

The live checkpoint is an accepted untagged production build; `tag: null` is truthful. Existing immutable tags are `v1.0.0-rc.1` and `v1.0.0-rc.2`; there is no `v1.0.0` tag at this checkpoint. Do not fabricate a tag or rewrite metadata to reconcile older RC instructions.

Future intentional tags require their own authorization, matching package/lockfile version, and exact clean Git identity. A tag must exist before an artifact that claims it is built. `npm run check:release` and `OE_RELEASE_TAG` enforce that stronger tagged contract. Do not move published tags or replace accepted artifact bytes. The [RC procedure](RC-PROCEDURE.md) preserves the original RC history and clarifies its current applicability.

Record user-visible changes in the changelog. Release records should identify source, presentation, package version, tag or explicit absence, CI run/attempt, artifact and archive digests, verification limits, activation receipt, and rollback source. Documentation-only changes do not require redeploying identical application behavior solely to change its source label.

## Production operation and boundaries

Use [PRODUCTION-BUILD.md](PRODUCTION-BUILD.md) and `ops/sync-release.py` to prepare an inactive release from its complete verified manifest. The synchronizer does not activate or reload the site. Retain the previous release, verify backup health and rollback, then activate only with explicit authorization. Never overlay unverified files on the served tree.

Follow current VPS access, Nginx, ACME/Certbot, and backup standards. Preserve unrelated domains, DNS/mail, privileges, firewall, SSH, and backup systems. Validate Nginx before any authorized reload. Verify HTTPS, redirects, public routing/readings, canonical/sitemap/robots behavior, branded HTTP 404, security headers, asset delivery, and exact deployed identity. CI holds no production deployment credentials and performs no automatic activation.

The live site has no analytics or authored-content transmission. The retained [Analytics policy](ANALYTICS-POLICY.md) governs a separately approved future proposal, not this release. A production build does not activate analytics or authorize CSP changes. Human accessibility/device review and deployment evidence must be reported honestly; automated checks are not a substitute for unperformed review.

## Historical release records

Everything below is retained from the earlier release standard, beginning with its dated CI-cost review and foundation/phase checkpoints. Repository settings, accepted hashes, staging instructions, and status statements describe their original observations, not current live infrastructure or a fresh protection-settings audit. Do not rerun historical deployment exceptions.

## CI economics

GitHub documentation reviewed 2026-09-16 says standard hosted runners are free for public repositories. Older private-repository minute exhaustion is not assumed to block this project. Larger runners and artifact/cache storage have separate billing rules. Use standard Ubuntu runners, bounded jobs, least-privilege `contents: read`, short artifact retention, and no deployment credentials in CI.

Source: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions).

## Repository protection and historical foundation checkpoint

Main requires a PR and GitHub Actions app 15368 check `verify`, with strict up-to-date branches and zero required additional approving reviews. Admin enforcement is enabled; force pushes and deletion are disabled. The owner retains settings access for deliberate emergency recovery. No CI credential or automatic bypass was created.

At foundation closure, staging represented accepted foundation commit `701664c1b4af37287f4b16fcf8a76a41d09f00c7`. Operational closure adds tests, scripts and documentation without changing application files. Merging those records need not redeploy identical application behavior solely to replace its truthful source label. The acceptance record distinguishes deployed source from later operational/documentation commits. Any future application change requires a new verified artifact and explicit staging acceptance.

The following Phase 2 through Phase 7 candidate exceptions are historical authorization records. Their draft/unmerged instructions applied at those checkpoints; the final Phase 7 closeout below supersedes their status claims.

## Authorized Phase 2 staging exception

The owner authorized the dedicated Next Move feature PR head on staging for product review, before merge. This is a review candidate, not accepted main. Use `0.1.0-dev.2`, retain exact full-SHA build metadata and immutable release bytes, preserve the previous accepted `bd984a8986a658c6bd0d0d663c4e30f5c2f09d80` release, and keep the PR draft/unmerged until explicit product approval. No production tag, production deployment, certificate, or indexing change is part of Phase 2.


## Phase 3 Decision Room candidate

The Phase 3 owner instruction authorizes an exact unmerged Decision Room feature candidate on staging for personal product review. Version: `0.1.0-dev.3`. The accepted rollback base is `26ff9be784ce2395413b19be441dd418b0e6ab77`. PR must remain draft and unmerged; no production deployment or tag. The general staging banner remains as approved.

## Phase 3 product approval and banner closeout (2026-09-21)

The owner approved Decision Room subject only to replacing the staging notice with “Current tools are staged for development and review. Not a production release.” The “Development staging” label stays unchanged. Earlier candidate records above describe their historical gates. The owner now authorizes regular protected merge of PR #5 after full feature and deployed candidate verification, followed by a clean accepted-main build, immutable staging deployment, full deployed verification and existing VPS backup/health checks. Production remains untouched.

Keep `0.1.0-dev.3`: this staging-status copy correction completes the same reviewed development candidate and does not require a new application version or release tag. No product behavior or dependencies change.

## Phase 4 candidate staging exception

The owner authorizes the clean unmerged `feature/build-a-standard-v1` candidate at `0.1.0-dev.4` on staging for product review. Accepted main `1a0909e9e3417c5eaf1f48cafc52da1be9a2d4ee` is the rollback release. Keep the PR draft and unmerged. Preserve the approved generic staging banner. Exact CI/local/HTTPS byte comparison, immutable release, atomic switch and existing VPS-wide backup/restore checks remain required. No production application, DNS, TLS, indexing, tag or release changes.


## Phase 5 Reset candidate staging exception

Accepted source and rollback are `77d921d8bd2aecab94f9581c36262bf48a54d608` (`0.1.0-dev.4`). The owner authorizes exact clean `feature/reset-v1` candidate deployment at `0.1.0-dev.5` for product review. PR #7 must remain draft and unmerged. Preserve the approved staging banner, restrictive CSP, noindex, immutable release, independent CI/local/HTTPS file comparison, existing backup/restore process and neighbor/firewall checks. No production, DNS, TLS issuance, tag or release. A sudo authentication requirement does not authorize privilege changes; prepare the verified payload and pinned helper before requesting the owner-run command.

## Phase 6 candidate staging exception

Verified accepted main and staging baseline: `396a7ea49a41fcc61fb3a0ab0402acad74a9dff1`, version `0.1.0-dev.5`. Historical Reset candidate notes precede its accepted merge. The owner authorizes clean unmerged `feature/rebuild-map-v1` at `0.1.0-dev.6` on staging for product review. Keep PR #8 draft and unmerged. Retain accepted main as rollback. Existing required verify check, separate local/staging test configs, immutable CI artifact comparison, atomic switch and VPS-wide backup/restore verification remain. No production, release tag, DNS, TLS or privilege-policy changes.


## Phase 7 candidate packaging exception

Verified accepted source and rollback: `5e44590d26122dc368655c9554bdd0b08faac667`, version `0.1.0-dev.6`. The owner authorizes clean unmerged `feature/do-it-now-v1` at `0.1.0-dev.7` for staged review, with a mandatory stop before privileged deployment. PR #9 stays draft/unmerged. Required exact-head verify, complete local matrix, independent CI artifact/strict local build comparison, immutable release, atomic switch and existing VPS-wide backup/restore calls remain required. The source-pinned helper preserves the exact Nginx hash and accepted release as rollback. No production, tag, release, DNS, TLS, firewall, SSH, privilege-policy or backup-architecture changes. Owner sudo precedes a separate deployed acceptance execution.

## Phase 7 closeout and current application checkpoint (2026-09-26)

PR #9 is merged and closed using the established merge-commit method. The accepted Phase 7 main checkpoint is `0df2c7d3338abb18968ef0cca7c86f41455d6d2d`; later documentation-only commits do not replace this application acceptance provenance. Development version remains `0.1.0-dev.7`.

Staging retains accepted application source `a7e8ec325703856542aa29236776be6351604b33`. Final workflow head `b3a9b45965c318312360b9bb8385dadc8f784dd5` and the Phase 7 merge differ from that application only in `.github/workflows/ci.yml`. Staging application normalization is not required; `build.json` must keep its truthful deployed source rather than being relabeled or rebuilt solely to match repository history.

Run `36268773707` passed the dedicated deployed suite, 468 passed / 0 skipped / 0 failed with zero retries. See [Phase 7 acceptance](PHASE-7-ACCEPTANCE.md) for complete evidence and limitations. Production remains untouched, with no Phase 7 tag or GitHub Release. This checkpoint does not waive any production gate or authorize deployment.
