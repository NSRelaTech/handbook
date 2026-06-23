# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The **Novi Sad Citizen's Handbook** — a free, multilingual civic guide (how the city is governed, how to take part, how to organize a neighborhood). An **Astro 6 + Starlight** static site, deployed to Netlify at novi-sad-handbook.netlify.app. Built by NSRT (Novi Sad Relational Tech), part of CIBC. This is a content site: the substance is Markdown, the code is config.

## Commands

```
npm install
npm run dev      # astro dev — local server
npm run build    # astro build -> dist/
npm run preview  # serve the production build
```

Content lives in `src/content/docs/` as Markdown/MDX. The Starlight `docs` collection is wired in `src/content.config.ts` (`docsLoader` + `docsSchema`) — adding a page is just a file there, but it won't appear in nav until you add it to the sidebar (below).

## Architecture

Stock Astro + Starlight; everything meaningful is in `astro.config.mjs`:

- **Trilingual:** `defaultLocale: 'root'` = English (`en`), plus `sr` (Srpski) and `ru` (Русский). Localized versions of a doc live under the locale's directory; a missing translation falls back to root.
- **Sidebar is explicit, not auto-generated.** Nav is a hand-listed set of groups (`Start here`, `How Novi Sad is governed`, `Get involved`, `Organize your neighborhood`, `Resources`), each pointing at specific `slug`s. A new page must be added to this `sidebar` array to show up.
- `pagefind: true` (static search), `editLink` to GitHub, `lastUpdated: true`.

## Gotchas

- **Astro 6 requires Node ≥ 22.12.** `netlify.toml` pins `NODE_VERSION = "22"`; use Node 22+ locally too or `npm install` / build will fail. This is the most common breakage.
- **New content needs a sidebar entry** in `astro.config.mjs` — the sidebar does not auto-discover pages.
- **Translations are per-locale files**, not inline — add `sr`/`ru` copies under their locale dirs when localizing.

## Deployment & licensing

- **Netlify** (`netlify.toml`): build `npm run build`, publish `dist/`.
- **Content** (`src/content/`): CC-BY-4.0 (`LICENSE-CONTENT`) — meant to be copied/adapted for other cities with attribution. **Code** (config, components): MIT (`LICENSE`).
- Tracker: GitHub Issues on `NSRelaTech/handbook`.
