# Only Empowerment

Only Empowerment is a free, privacy-focused interactive educational platform built around four original personal development frameworks by Jim Lunsford. It is for anyone who needs standards to live by, wants to rebuild their daily life, keeps losing consistency, or keeps putting off the next move. Each framework teaches with full lessons and worked examples, then lets you practice on ordinary situations. There are no accounts and no tracking, and nothing you enter is sent to the site. Everything it teaches can also be read and printed with JavaScript off.

Live website: [onlyempowerment.com](https://onlyempowerment.com/).

## Screenshots

![The homepage at desktop width: the Only Empowerment name beside a menu of the four frameworks; the heading, A place to learn how to live differently, with a short introduction; a dark green panel, Start here if, that matches four situations to the four frameworks; and the first section, Why it's free](docs/images/home-desktop.png)

<table>
<thead><tr><th>The PERIOD Code</th><th>The Pure Execution Mode workshop</th></tr></thead>
<tbody><tr><td valign="top"><img src="docs/images/period-desktop.png" alt="The PERIOD Code at desktop width: the heading, Your values have to show up, with an introduction and a button, Start with an ordinary moment; then an example, You owe someone an update, with two cards side by side, the negotiation and the standard" width="384"></td><td valign="top"><img src="docs/images/workshop-desktop.png" alt="A practice screen in the Pure Execution Mode workshop at desktop width: the heading, The tools are still scattered, a short situation about returning borrowed tools, the question, What will you do with the available time, and three choices, beside a list of the workshop's four stages" width="384"></td></tr></tbody>
</table>

| The homepage on a phone | The Discipline Loop on a phone | The Standard Card on a phone |
|---|---|---|
| <img src="docs/images/home-phone.png" alt="The homepage on a phone 390 pixels wide: the site's name with a Menu button, the heading, the short introduction, and the Start here if panel with its four choices" width="240"> | <img src="docs/images/loop-phone.png" alt="The Discipline Loop on a phone 390 pixels wide: its heading, three buttons, Understand the loop, Try a pressure point, and Read or print the complete experience, and the top of a panel listing the parts of the cycle" width="240"> | <img src="docs/images/standard-card-phone.png" alt="The optional Standard Card on a phone 390 pixels wide: the heading, Turn a Value into a Standard, a note that your words stay in the open tab, and the form's first question, which value the card will focus on" width="240"> |

## What It Does

You can start with any framework. None of them requires another.

**[The PERIOD Code](https://onlyempowerment.com/#/period).** Values and standards. Six connected lessons teach Ownership, Purpose, Resilience, Integrity, Discipline, and Empowerment, each with an example from ordinary life. An optional Standard Card turns one value into a behavior you can copy or print. Details: [Framework map](docs/FRAMEWORK-MAP.md#period-decision-lenses).

**[How to Rebuild Yourself](https://onlyempowerment.com/#/rebuild).** The order for rebuilding a daily life, from raising a standard to owning the result. Six different situations let you test the ideas. Details: [Framework map](docs/FRAMEWORK-MAP.md#rebuild-sequence) and the [teaching source](docs/work53-source/).

**[The Discipline Loop](https://onlyempowerment.com/#/loop).** How pressure becomes a choice, and how repeated action builds self-trust. A practice example lets you follow a choice and see what it reinforces. Details: [Framework map](docs/FRAMEWORK-MAP.md#reinforcement-boundary) and the [source map](docs/work70/work69-source-map.md).

**[Pure Execution Mode](https://onlyempowerment.com/#/execution).** A guided workshop for carrying a sound decision into action. It shows the five steps first, then hands you the decisions, changes the facts, and ends with a new situation and less guidance. Details: [the workshop](docs/work82/README.md).

**Reading and printing.** The complete teaching is also a set of plain [reading pages](https://onlyempowerment.com/read/index.html). Each has its own address, prints cleanly, and works without JavaScript. Details: [Production build](docs/PRODUCTION-BUILD.md) and [UX and accessibility](docs/UX-AND-ACCESSIBILITY.md).

**Privacy.** No accounts, analytics, tracking, cookies, or AI service, and no way for the app to send your answers to a server. What you choose or type stays in the open tab's memory, and reloading or closing the tab clears it. Copying and printing happen only when you ask. The web host still sees ordinary requests, such as your IP address and the page you asked for. Details: [Privacy architecture](docs/PRIVACY-ARCHITECTURE.md).

**Accessibility.** The target is WCAG 2.2 AA: keyboard use, visible focus, enlarged text, narrow screens, and reduced motion. It is a target, not a certification. Details: [UX and accessibility](docs/UX-AND-ACCESSIBILITY.md).

**No scores and no streaks.** The app doesn't rate you, rank you, or decide for you. It is education, not a clinical tool or a replacement for professional care. Details: [Product doctrine](docs/PRODUCT-DOCTRINE.md#refusals).

## How It Was Built

Jim Lunsford directs the project. The four frameworks are his. He decides what the app teaches and what each change must do, and he approves every merge and every release to the live site. AI tools write the code and the documents. By the Git history of `main` at commit `f927e21` (December 21, 2026), 246 commits:

- **ChatGPT and Codex (OpenAI)**, September 16 to November 28, 2026: 189 commits, 140 under Jim's name and 49 authored by Codex. The project [began in ChatGPT](https://jimlunsford.com/when-my-repository-became-part-of-the-ais-memory/). The Git history doesn't say which tool wrote each of the 140.
- **Claude (Anthropic), through Claude Code**, December 21, 2026: 4 commits.
- **Merges:** 53 merge commits, from September 16 to December 21, 2026.

The app is Preact and TypeScript, built by Vite into static files. There is no application server and no database ([why](docs/decisions/0001-APPLICATION-ARCHITECTURE.md)). Each change is made on its own branch. Today it is checked by [GitHub Actions](.github/workflows/ci.yml): formatting, a dependency audit, unit tests, a production build, and browser tests in desktop and mobile Chromium. Weekly, manual, and tagged runs add Firefox and WebKit. The browser tests cover navigation, reading without JavaScript, printing, privacy, and automated accessibility checks ([testing](docs/TESTING.md)). Merging doesn't change the live site. Every release is a separate build, verified by checksum and approved before it goes live, with the previous one kept for a rollback ([production build](docs/PRODUCTION-BUILD.md)).

## Run It

**What you need:** Node.js 24 and npm.

```sh
npm ci
npm run build
npm run preview
```

Then open http://localhost:4173/. `npm run build` makes the local test version, which tells search engines to stay away. `npm run dev` starts the development server.

To check a change:

```sh
npm run format:check
npm test
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
```

The [development guide](docs/DEVELOPMENT.md) has the details, and the [production build guide](docs/PRODUCTION-BUILD.md) covers building and deploying the live version.

## Status

- **Current version:** 1.0.0, the version in [package.json](package.json).
- **Live:** at [onlyempowerment.com](https://onlyempowerment.com/) since November 28, 2026. The site's [build.json](https://onlyempowerment.com/build.json) names the exact commit it runs. `main` can be ahead of it.
- **No tagged 1.0.0 release:** the live site is deployed from an accepted commit on `main`. There is no `v1.0.0` tag, only two early release candidates ([release standard](docs/RELEASE-STANDARD.md#versions-tags-and-release-records)).
- **Not covered by the checks:** physical phones, screen readers, and full WCAG conformance. The [testing guide](docs/TESTING.md#documentation-and-acceptance-checks) says what the checks establish.

## Documents

- [Development](docs/DEVELOPMENT.md), [testing](docs/TESTING.md), and [contributing](CONTRIBUTING.md)
- [Production build](docs/PRODUCTION-BUILD.md) and the [release standard](docs/RELEASE-STANDARD.md)
- [Privacy architecture](docs/PRIVACY-ARCHITECTURE.md), and the [analytics policy](docs/ANALYTICS-POLICY.md), which sets the conditions for any future analytics. None is active.
- [Product doctrine](docs/PRODUCT-DOCTRINE.md) and the [framework map](docs/FRAMEWORK-MAP.md)
- [UX and accessibility](docs/UX-AND-ACCESSIBILITY.md) and the [UI design standard](docs/UI-DESIGN-STANDARD.md)
- [Application architecture](docs/decisions/0001-APPLICATION-ARCHITECTURE.md) and [mobile performance](docs/MOBILE-PAGESPEED.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md): what each version changed

The dated phase, work, and batch files in [docs](docs/) are records of their time. Some describe six earlier tools that the app no longer has.

## License and Credits

Copyright (C) 2026 Jim Lunsford. The code, the documents, and the lesson adaptations in this repository are free software, licensed under **AGPL-3.0-or-later**: the GNU Affero General Public License, version 3 or any later version. [LICENSE](LICENSE) holds the license text, and [COPYRIGHT](COPYRIGHT) says what it covers. Jim's published books and the articles on JimLunsford.com are not covered, and the license grants no trademark rights. What you write in the app is yours.

Only Empowerment bundles Preact, under the MIT License, and the Source Serif 4 and Source Sans 3 fonts, under the SIL Open Font License. Their notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

A [Phoenix 2:33 LLC](https://phoenix233.com) Project by [Jim Lunsford](https://jimlunsford.com).

## About the Maintainer

Jim Lunsford builds and maintains web applications, browser games, and publishing software, using AI workflows he built for coding and publishing. He writes the requirements and the build plan, directs the implementation with AI, tests what comes back, and decides what ships.

Featured projects:

- **[Free Country](https://github.com/jimlunsford/freecountry):** A free-to-play browser game for phones. Columbus, Indiana, has fallen to an invasion, and you stayed to fight to take it back. Each day you patrol, fight, and level up, working toward the bosses who hold the town. In development. Launching at [freecountrygame.com](https://freecountrygame.com/). [How it's built](https://jimlunsford.com/free-country-the-game-im-building/).
- **[Bonumark Stream](https://github.com/jimlunsford/bonumarkstream):** An open-source microblogging and independent publishing platform built with PHP and MariaDB. Features include content portability, customizable themes, and optional ActivityPub federation. [Project website](https://bonumark.org/).
- **[Legend of the Green Dragon: Resurrection](https://github.com/jimlunsford/legend-of-the-green-dragon-resurrection):** The preservation and modernization of a classic browser-based role-playing game. Updated for modern PHP and database environments, with substantial security improvements and a redesigned responsive interface. [Live website](https://legendofthegreendragon.com/).
- **Only Empowerment:** this project.
- **[Proof](https://github.com/jimlunsford/proof):** A custom WordPress theme developed specifically for independent authorship, long-form content, books, and digital publishing. [Live website](https://jimlunsford.com/).

Work with Jim: [Work With Jim](https://jimlunsford.com/work-with-jim/), or his [contact page](https://jimlunsford.com/contact-jim-lunsford/).
