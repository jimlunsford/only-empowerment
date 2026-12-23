# Contributing

Start with the [README](README.md), current [privacy architecture](docs/PRIVACY-ARCHITECTURE.md), [development](docs/DEVELOPMENT.md), [testing](docs/TESTING.md), and [UI Design Standard](docs/UI-DESIGN-STANDARD.md). The product is the live four-framework learning site; older six-tool doctrine, scope, phase, work, and batch documents describe historical checkpoints. Issues with synthetic examples and clear expected behavior are welcome. Never post personal tool responses or security-sensitive material in public issues.

By submitting an original contribution for inclusion, you agree that it may be distributed under AGPL-3.0-or-later. Submit only material you have the right to contribute and preserve applicable third-party notices. Contributions do not transfer copyright ownership. Discuss substantial changes before implementation.

Every proposed change should explain the user problem, resulting behavior, relevant framework source, privacy/network/storage implications, accessibility behavior, and verification. Keep feature work on short branches with a PR. No AI runtime dependency, telemetry, psychological scores, or engagement mechanics. User wording stays user-owned; tools do not choose for people.

Do not modify infrastructure or production through a feature PR without its own explicit deployment review. Never commit secrets, private project sources, real answers, or server backups.

## Current source and verification

Use the latest verified main as the base for a short branch. The live site's [build.json](https://onlyempowerment.com/build.json) names the exact commit it runs; a later source/documentation commit does not itself deploy the site. Keep dated evidence and historical hashes intact. Files such as `docs/work53-source/`, preservation manifests, source maps, and old-named test helpers still have active consumers.

Run type checking, formatting, unit tests, and relevant checks for the change. PR/main CI runs desktop/mobile Chromium; manual, weekly, and tag runs add Firefox and WebKit. Local staging presentation remains a regression target, but `dev.onlyempowerment.com` is retired. Leave live-staging verification disabled. Explain any testing limits and preserve privacy, no-JavaScript reading, print, and keyboard behavior.

A contribution does not authorize pushing, merging, tagging, or deploying beyond the owner's task scope. Production activation follows the separately approved [release procedure](docs/RELEASE-STANDARD.md).

## README

`README.md` follows the README standard Jim's public projects share. Its sections are, in order: a title and an opening paragraph, Screenshots, What It Does, How It Was Built, Run It, Status, Documents, License and Credits, and About the Maintainer. Headings are in title case, there are no em or en dashes, and every claim is true at the commit it ships in.

A change to anything the README states updates the README in the same pull request: a version, a requirement, a feature, a command, or a file or heading it links. `tests/readme.test.mjs` checks what it can on every pull request. It can't tell whether a sentence is true, so the reviewer does.

The screenshots in `docs/images/` come from a local production build, at 1440 and 390 pixels wide, with nothing typed in. When a screen they show changes, take them again and update their alt text. How It Was Built counts commits up to a named commit, so change the commit, its date, and the counts together.
