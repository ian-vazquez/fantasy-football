# Start Sheet

A static, single-page fantasy football site: a weekly **start/sit board** plus a **waiver wire** ratings page. Everything renders client-side from one data file, so updating the site each week is just editing data — no build step, no backend.

**Live site:** open `index.html` directly, or serve the folder with any static host (GitHub Pages, Netlify, `python -m http.server`, etc.).

## What it does

- **Start / Sit board** — Players grouped into tiers (Locks, Confident starts, Flex & streamers for starts; Bench them, Lean sit for sits), filterable by position, start/sit/all, and a text search. A "podium" up top highlights the best start at each position.
- **Waiver wire** — Free-agent pickups rated on Role, Schedule, and Upside (1–5 each), rolled into a 20–100 overall score and a star rating, with a suggested FAAB bid and rostered %. Grouped into tiers (Must add, Strong adds, Speculative stashes, Skip unless desperate).
- Both views share the same filter/search UI pattern and are driven entirely by `window.PLAYERS` / waiver data in `data.js`.

## Tech stack

- Plain HTML/CSS/JS — no bundler, no package.json.
- [Alpine.js](https://alpinejs.dev/) (loaded from CDN) handles all reactivity: filtering, searching, and view switching (`board()` in `app.js`).
- Google Fonts (IBM Plex Sans, Pixelify Sans, Press Start 2P) for styling.

## File structure

| File | Purpose |
|---|---|
| `index.html` | Page markup and structure for both the Start/Sit and Waivers views. |
| `app.js` | Alpine component logic: tier grouping, filtering, search, star/pip rendering, overall-rating math. |
| `data.js` | **The only file you edit week to week.** Holds `window.WEEK`, `window.PLAYERS` (start/sit data), and the waiver wire dataset, plus source links. |
| `styles.css` | All styling. |

## Updating for a new week

1. Open `data.js`.
2. Bump `window.WEEK` (`number`, `season`, `updated`).
3. Replace the `window.PLAYERS` entries with this week's start/sit calls — each player needs `name`, `team`, `pos`, `opp`, `verdict` (`"start"` / `"sit"`), `tier`, `headline`, `note`, and `tags`.
4. Update the waiver wire section with this week's free-agent ratings (`role`, `sched`, `upside` on a 1–5 scale, plus `faab`, `rostered`, `term`).
5. Update the `sources` / `waiverSources` lists if you cited new rankings.
6. Save and refresh `index.html` — no build or deploy step beyond pushing the updated file.

## Disclaimer

This is an independent fan project, not affiliated with the NFL or any team. Picks and ratings reflect published rankings as of the "Updated" date shown on the site and don't account for news after that point — always check injury reports and inactives before kickoff.
