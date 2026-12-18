# The Sticker Studio — Social Media Content Planner

[![Live demo](https://img.shields.io/badge/Live%20demo-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/social-media-planner/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/social-media-planner?style=flat-square)

**▶ Try it live:** https://beingcrazyasalways.github.io/social-media-planner/ — no install, runs in your browser.

![Social Media Content Planner screenshot](docs/screenshot.webp)


**Workshop No. 4 of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)** — a front-end demo for planning a week of social media content across Instagram, LinkedIn, X (Twitter) and YouTube, built by Suryansh Thakur as a portfolio project.

**Live demo:** https://beingcrazyasalways.github.io/social-media-planner/
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects

> Honest note: this is a front-end planning demo with sample data. It is **not connected to real social accounts** — nothing is posted anywhere, and all data stays in your browser via `localStorage`.

## What it is

A single-page content planner that helps you draft, schedule and balance posts for four platforms. It enforces each platform's character limits, suggests hashtags, hints at sensible posting times (IST), and lets you export the plan for sharing with a team.

## Features

- **Multi-platform composer** — Instagram (caption 2,200), LinkedIn (3,000), X (280) and YouTube (title 100 / description 5,000), with a live character counter that warns near the limit and blocks saving over it.
- **Weekly calendar** — Monday–Sunday view of scheduled posts, previous/next week navigation, today highlighted, click any post to edit it.
- **Content pillars** — Educational, Promotional, Behind-the-Scenes, Engagement and Testimonial, with a pillar-balance bar chart in the stats strip.
- **Hashtag suggestions** — generated from the selected pillar plus simple keyword extraction from your text; click a chip to append it.
- **Best-time hints** — static, sensible IST windows per platform (e.g. Instagram 11:00–13:00 & 19:00–21:00) with a "Use best time" button.
- **Post management** — edit, delete, and mark posts as Draft, Scheduled or Published; filter the list by platform and status.
- **Stats strip** — posts this week, per-platform counts, status counts and pillar balance.
- **Export** — download the plan as `.txt` or `.json`, or copy a ready-to-paste weekly summary to the clipboard.
- **Persistence** — everything is saved in `localStorage`; on first load, 8 clearly-labelled sample posts are seeded across the current week (resettable from the footer).

## Design — The Sticker Studio

Part of The Builder's Atlas family: a shared parent strip/footer, stamp-in title, press-down buttons and a dashed route divider, with this workshop's own motif — outlined sticker chips, washi-tape panel headers and bold day blocks.

- **Themes:** Midnight Atlas (dark, default) + Daylight Atlas (light), toggled from the parent strip and persisted in `localStorage` (`atlas-theme`).
- **Palette (dark):** Ink Black `#0B0C0E` · Panel `#141619` · Raised `#1C1F23` · Hairline `#2A2E33` · Bone `#EDE9E1` · Ash `#9BA1A8` · Faint `#6B7178` · accent Coral `#E87A5D`.
- **Palette (light):** Paper `#FAF8F3` · Panel `#FFFFFF` · Raised `#F1EEE6` · Hairline `#E2DED3` · Ink `#17181A` · Slate `#5C6268` · Faint `#8A8F96` · accent Coral `#C2543A`.
- **Fonts:** Sora (800 display) + Inter, via Google Fonts.
- Responsive from small phones to TV widths; the calendar scrolls horizontally with snap on small screens. `prefers-reduced-motion` respected.

## Tech

- HTML, CSS and vanilla JavaScript — no build step, no frameworks, no external APIs.
- `localStorage` for persistence.
- Google Fonts: Sora (headings) + Inter (body).
- `theme-init.js` sets the theme before paint (keeps the CSP free of inline scripts).
- The pure logic in `app.js` (character counting, hashtag suggestions, week-date math, stats, export formatting) is exported behind a Node guard (`if (typeof module !== 'undefined')`), so it can be unit-tested in Node.

## Run locally

Open `index.html` in any modern browser — that's it. No server or install step is needed. (Serving the folder with any static file server also works.)

## Sample data & limitations

- The 8 seeded posts are examples written for this demo; edit or delete them freely, or use "Reset demo data" in the footer to restore them.
- Best-time hints are static guidance, not live analytics.
- Character limits reflect the platforms' commonly documented limits at the time of building; platforms may change them.

---

Built by Suryansh Thakur — front-end demo, runs entirely in your browser. Part of The Builder's Atlas. · [Portfolio](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)

## Languages / 言語

English and Japanese (日本語) are supported. Use the EN / 日本語 switcher in the top strip, or open the demo with `?lang=ja` (English: `?lang=en`). The choice is remembered in your browser (`localStorage` key `atlas-lang`). Platform names, character limits, hashtags you type, and your own post text are never translated; sample posts are shown in the selected language until you edit them.

英語と日本語に対応しています。上部の EN / 日本語 スイッチャー、または `?lang=ja` 付きのURLで切り替えられます。選択はブラウザ（`localStorage` の `atlas-lang`）に保存されます。プラットフォーム名、文字数制限、入力したハッシュタグや投稿文は翻訳されません。サンプル投稿は、編集するまで選択した言語で表示されます。

## Engineering notes

- Each platform has its own character limit and validation path (`getCharLimit`, `validatePost`), so over-length posts are caught before scheduling.
- Calendar maths is explicit (`startOfDay`, `getWeekStart`, `addDays`) rather than string-based, avoiding week-boundary bugs.
- Posts carry a content pillar and status; best-time hints are computed per platform instead of hard-coded text.
- User-entered text is never machine-translated — only UI labels localise between EN and JA.

## Licence

MIT — see [LICENSE](LICENSE). Built by [Suryansh Thakur](https://github.com/beingcrazyasalways) as part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/).
