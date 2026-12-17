# Social Media Content Planner

A front-end demo for planning a week of social media content across Instagram, LinkedIn, X (Twitter) and YouTube — built by Suryansh Thakur as a portfolio project.

**Live demo:** https://beingcrazyasalways.github.io/social-media-planner/
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/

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

## Tech

- HTML, CSS and vanilla JavaScript — no build step, no frameworks, no external APIs.
- `localStorage` for persistence.
- Google Fonts: Space Grotesk (headings) + Inter (body).
- The pure logic in `app.js` (character counting, hashtag suggestions, week-date math, stats, export formatting) is exported behind a Node guard (`if (typeof module !== 'undefined')`), so it can be unit-tested in Node.

## Run locally

Open `index.html` in any modern browser — that's it. No server or install step is needed. (Serving the folder with any static file server also works.)

## Sample data & limitations

- The 8 seeded posts are examples written for this demo; edit or delete them freely, or use "Reset demo data" in the footer to restore them.
- Best-time hints are static guidance, not live analytics.
- Character limits reflect the platforms' commonly documented limits at the time of building; platforms may change them.
