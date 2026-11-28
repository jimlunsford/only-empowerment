# Security

The live four-framework application is static browser software with no account system, server response store, AI API, or runtime secrets. Its important risks are XSS, dependency/build compromise, host tampering, browser-local exposure, unsafe future imports, and misleading privacy/deployment claims.

Render responses as text. Do not use raw HTML injection, eval, dynamic code, or user-controlled network URLs. Future import files must have size limits, strict schemas and version checks, and never executable content. Treat browser storage as accessible to same-origin scripts and potentially extensions, not a vault.

Use local assets, restrictive CSP, secure HTTPS and referrer/security headers. Keep repository metadata, environment files, backups, credentials, deployment keys and infrastructure secrets out of served files and Git. Lock and review dependencies. CI needs read-only repository access; no production keys in pull-request jobs.

## Analytics boundary

Future production Google Analytics requires explicit approval, privacy/CSP review and synthetic private-marker network tests under [Analytics policy](docs/ANALYTICS-POLICY.md). User-authored tool, saved, artifact and clipboard content must never become analytics input, including through URLs, titles or user properties. Advertising/profile-building features remain prohibited. Live production and both presentation modes remain analytics-free with their restrictive CSP. Drafts and illustrative choices stay in memory. The confirmed legacy deletion control is the only current access to old storage keys; it does not read record values. Policy approval alone does not permit runtime or network changes.

## Reporting

Do not open a public issue containing private responses, credentials, or an exploit that exposes users. GitHub private vulnerability reporting was verified enabled on 2026-09-16; that is a historical verification, not a new settings audit. Use the repository's Security tab and **Report a vulnerability** to submit a private report. Keep any reproduction synthetic and omit real tool answers or unrelated secrets. No guaranteed response time is currently promised.

Production checkpoint, November 28, 2026: `044a577f3c8188b610264f704f6ec21019093cd7`, version `1.0.0`. Review current main for source changes and identify the actual deployed commit when reporting a production issue. `dev.onlyempowerment.com` is retired and must not be used as an acceptance target. Local staging presentation is still tested in CI.

See [privacy architecture](docs/PRIVACY-ARCHITECTURE.md) and [release guidance](docs/RELEASE-STANDARD.md). Hosting logs, browser recovery, clipboard/PDF copies, and device backups are outside app deletion. Memory-only state is not an encrypted vault or a secure-erasure promise.
