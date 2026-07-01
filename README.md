# Screenbound Compass

Unofficial fast-test guide site for Screenbound by Crescent Moon Games / Those Dang Games.

## What this is

A source-backed, no-playtest-yet static guide site for Screenbound (3D + 2D Qboy dual-world puzzle platformer). This is a **fast-test v0.1** — not a full wiki, not a walkthrough site, and not affiliated with the developer or publisher.

## Pages

- `/` — Task hub with game identity snapshot
- `/screenbound-demo-guide/` — Core mechanic and demo help checklist
- `/screenbound-controls-qboy-setup/` — Controls overview and pre-demo setup (NOT tested)
- `/screenbound-beginner-tips/` — Spoiler-light conceptual tips (NOT playtested)
- `/screenbound-release-date-platforms/` — Release/platform status tracker
- `/about/` — Unofficial disclaimer and content boundaries
- `/sources/` — Source trust methodology
- `/editorial/` — Editorial and testing policy
- `/contact/` — Corrections and contributions
- `/privacy/` — Privacy policy (no tracking, no cookies)

## Build commands

```bash
npm install
npm run check      # TypeScript + Astro type check
npm run validate   # Forbidden phrase check against built HTML
npm run build      # Production build
```

## What is NOT published

- Exact puzzle solutions or walkthrough routes
- Tested key bindings (not yet played)
- Best route / all secrets / tier list / best build
- Official screenshots or Steam capsule art
- Active code values
- Content copied from YouTube or other guide sites

## Content status

- Official facts (identity, mechanic, demo existence): confirmed from official sources
- Control specifics: marked "NOT hands-on tested"
- Beginner tips: spoiler-light conceptual, marked "Partial"
- Release date: press-sourced, marked "needs official re-check"

## Tech

- Astro 4 + TypeScript
- Static output, no database, no ads, no analytics
- @astrojs/sitemap for sitemap generation
- CSS-only design (no images, no external icon fonts)

## Development

This site is the public-facing part only. The private evidence pack (source-log.csv, claims.yaml, content-gaps.md, asset-rights.csv) stays in `D:\游戏站项目\research\screenbound\` and is never uploaded to this repository.