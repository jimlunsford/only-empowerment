# Production build and static deployment

## Production checkpoint, November 28, 2026

The live four-framework site uses version `1.0.0`, production presentation. Its [build.json](https://onlyempowerment.com/build.json) names the exact commit it runs. Its sitemap contains the homepage and 14 `/read/*.html` documents. `dev.onlyempowerment.com` is retired. This guide describes preparing and verifying a later artifact; it does not authorize activation or change the live identity when documentation is updated.

The initial production launch used `9ffca83d6f1629b4b56d6dfdf814bcafa242e239`; later accepted deployments added editorial, About/contact, SEO/static-reading, and mobile performance improvements. See [CHANGELOG](../CHANGELOG.md).

## Build modes

Use Node 24 and the committed lockfile. From a clean checkout of the accepted commit, the exact VPS shell production build command is:

```sh
npm ci
OE_RELEASE_BUILD=1 npm run build:production
```

This explicitly selects `OE_PRESENTATION=production`. `dist/build.json` reports version `1.0.0` and presentation `production`, while retaining truthful commit, tag and dirty metadata. `robots.txt` allows `/`; `index.html` and every `/read/*.html` omit `noindex` and `nofollow`. The 404 page deliberately remains non-indexable in both modes.

For local staging-presentation regression checks (no live staging host):

```sh
OE_RELEASE_BUILD=1 npm run build:staging
```

Plain `npm run build` defaults to staging when `OE_PRESENTATION` is unset. Staging reports presentation `staging`, keeps `Disallow: /` and `noindex, nofollow` on the homepage and every reading. The package version is `1.0.0` in both modes. Each build clears `dist`; preserve the production artifact before building staging. `OE_RELEASE_BUILD=1` refuses dirty source. The deployed checkpoint is untagged; it truthfully records `tag: null`. No `v1.0.0` tag exists at this checkpoint. Use `OE_RELEASE_TAG` only for an independently authorized exact tag matching the package version, as described in [release guidance](RELEASE-STANDARD.md). Never invent or move a tag to relabel existing bytes.

## Release contents and stale-file removal

`404.html` and its small `404.css` are copied from `public/`, along with the local font subsets, full-font fallbacks, license notices, and favicon. Vite also generates complete static readings and their styles, canonical metadata, and the production sitemap. Preserve every emitted lazy JavaScript chunk and all font files in the manifest. No script or third-party asset is needed. Root-relative asset and recovery links work even for a deeply nested missing URL. `SHA256SUMS` covers every artifact file except itself.

The older `ops/deploy-*-candidate.py`, foundation and recovery scripts are historical, commit-pinned procedures, not current deployment entry points. Do not relax their pins or reuse them for this release. Use `ops/sync-release.py` to prepare the current artifact in an inactive candidate directory:

```sh
python3 ops/sync-release.py dist /var/www/onlyempowerment.com/releases/FULL_COMMIT-production
```

Replace `FULL_COMMIT` with the exact 40-character commit in `dist/build.json`. Do not use the retired dev root as a deployment target. The helper validates all hashes before writing, copies only manifest-listed files plus `SHA256SUMS`, and purges unlisted files and empty directories from that candidate, including `/rebuild-preview/`. It rejects traversal, duplicates, symlinks, dirty builds, wrong release names, and the site's current release. Do not serve a candidate while it is being prepared. A failed copy never activates it. Previous releases remain available for rollback.

Activation is a separately authorized operation: preserve the existing `current` target, verify the complete candidate against the independently accepted artifact, then atomically switch `current` to the candidate. Do not overlay files onto the served tree. The resulting served tree contains exactly the manifest plus the manifest itself. Do not use this helper on a deployment with a different root or activation layout without first adapting and reviewing it.

## Nginx response configuration

`ops/nginx-static.conf` is the current shared static-serving snippet. In the reviewed HTTPS block, replace the old static location rules with this snippet, preserving the site's root, certificate paths and security headers. Set `server_tokens off;` in the HTTP redirect block too. Keep the established ACME HTTP-01 snippet and TLS conventions. Do not install a second conflicting server block.

The snippet retains HTTP 404 when serving `/404.html`, blocks direct success responses from that error document, serves its local stylesheet/fonts, disables version disclosure, and enables gzip for JavaScript, CSS and SVG. Gzip is the portable compression choice; no optional Brotli module is required. If Brotli is already installed, it may remain enabled in the reviewed host configuration. Keep the existing CSP with `style-src 'self'` and `font-src 'self'`; the 404 needs no inline-style exception.

Production must remove any site-level or inherited `X-Robots-Tag` that blocks crawling. Any separately authorized future staging host would need blocking HTTP headers as well as staging output; no such host is part of the current deployment. HTML metadata alone cannot override a blocking HTTP header. Do not change shared headers for neighboring sites.

Before a later authorized reload, run `nginx -t`. Verify the actual host returns the branded body and status 404 for nested unknown paths and `/404.html`; test the production homepage and all readings, the 15-URL sitemap, self-referencing canonicals, robots and response headers, gzip with `Accept-Encoding: gzip`, and absence of a version in `Server`. Confirm `/rebuild-preview/` returns 404 and cannot serve old content. Local Vite preview verifies page rendering but does not establish Nginx status behavior. Preserve and verify the existing VPS backup and rollback procedure before activation.
