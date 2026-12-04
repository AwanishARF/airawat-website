# Airawat website — source library

The Airawat Research Foundation website (National AI CoE for Sustainable Cities), split from the
single-file review build (`Airawat_Website_2026_v8.html`, 12 Nov 2026) into an organised, buildable project.
Nothing about the content or design has changed. Every one of the 35 routes was checked against the
v8 file: identical text, the same images, no new errors.

## Quick start

Needs Node 16 or later. There are no dependencies to install.

```bash
node build.js --serve      # builds dist/ and serves it at http://localhost:8080, rebuilding on every change in src/
node build.js              # build once into dist/
```

`dist/` is also included ready-built. Without Node, serve it with any static server, for example
`cd dist && python3 -m http.server 8080`.

**Open the site through a server, not by double-clicking `dist/index.html`.** Browsers block the
home-page hero (WebGL) and the video loader from reading local files, so the hero stays blank when the
file is opened from disk.

## What's in the box

```
airawat-website/
├── build.js                 build + local server (no dependencies)
├── build.json               the manifest: page order, stylesheet order, script order
├── package.json             npm run build / npm run dev
├── COMPONENTS.md            index of every page, partial, stylesheet and script
├── src/
│   ├── index.template.html  <head>, then slots for partials and pages
│   ├── partials/            sprite (SVG icons), header (top nav + mobile nav), footer, review-dock
│   ├── pages/               one file per route (see the route table below)
│   │   ├── case-studies/    index + 11 case studies
│   │   ├── opportunities/   jobs, tenders, login
│   │   └── products/        products index + the container product detail pages render into
│   ├── styles/              64 stylesheets, numbered in cascade order
│   ├── scripts/             47 scripts, numbered in execution order (01–18 are content data)
│   └── assets/
│       ├── fonts/           Space Grotesk, Inter, JetBrains Mono (woff2, self-hosted)
│       ├── docs/            Punjab property-tax white paper (PDF)
│       └── images/          brand, hero, home, case-studies, products/{thumbs,screens},
│                            people/{leadership,researchers,team}, institutions,
│                            partners/{industry,startups}, news, media, platform, solutions, ui
└── dist/                    built site: index.html, css/styles.css, js/app.js, assets/
```

## How the site works

* **Single page, hash routes.** Every page is a `<section class="page" data-route="…">` inside `<main>`.
  The router (`scripts/23-router.js`) shows one section at a time according to `location.hash`
  (`#home`, `#team`, `#case-kanpur` …) and updates the title from `data-title`.
* **Product detail pages are generated**, not hand-written. `scripts/08-data-products.js` holds the
  12 products; `scripts/31-product-pages.js` renders `#product-<slug>` pages into the container in
  `pages/products/product-pages-container.html`, including the long-form detail blocks (`PX`).
* **Some sections are filled by script from data**: board, core team, research partners (grouped by
  vertical), institutions, industry logos, news, the product menu and flyout, footer logos.
* **Styles and scripts are concatenated in the order in `build.json`.** That order is the original
  cascade and execution order, so keep it. Classic scripts share one global scope, and later files use
  data declared in earlier ones.

### Routes

| Route | Source |
|---|---|
| `#home` | `pages/home.html` |
| `#how-we-work` | `pages/how-we-work.html` |
| `#platform` | `pages/platform.html` |
| `#case-studies` | `pages/case-studies/index.html` |
| `#case-kanpur` … `#case-mobility` (11) | `pages/case-studies/<name>.html` |
| `#solutions` | `pages/solutions.html` |
| `#products` | `pages/products/index.html` |
| `#product-<slug>` (12) | generated: `scripts/08-data-products.js` + `scripts/31-product-pages.js` |
| `#marketplace` (Partner with us) | `pages/marketplace.html` |
| `#team` (About us) | `pages/team.html` |
| `#jobs`, `#tenders`, `#login` | `pages/opportunities/*.html` + `scripts/47-opportunities-and-login.js` |
| `#join` | `pages/join.html` |

## Where to edit content

| To change… | Edit |
|---|---|
| Products (names, copy, features, case cards, status) | `scripts/08-data-products.js` |
| Product detail blocks ("How it works", flows, tiers, impact) | `scripts/31-product-pages.js` (`PX`) |
| Product thumbnails, industry partners and logos, expert profiles | `scripts/20-render.js` (`PTH`, `THUMB`, `IND`, `INDLOGO`, `EXPERTS`) |
| Board of Directors | `scripts/17-data-board.js` |
| ARF core team (leadership) | `scripts/11-data-core.js`; photos in `scripts/10-data-photos.js` |
| Team grid (24 people) | `pages/team.html`, section `#team-all` |
| Research partners and their verticals | `scripts/14-data-partners.js`, `12-data-partners-extra.js`, `15-data-partner-vert.js`, `16-data-verts.js` |
| Institutional network | `scripts/02-data-institutions.js`; logos in `scripts/01-data-logos.js` |
| Startups we work with | `pages/team.html`, section `#startups` |
| News | `scripts/21-news.js` |
| Jobs and tenders | `scripts/47-opportunities-and-login.js` (`JOBS`, `TENDERS`) |
| Case studies | `pages/case-studies/*.html`, plus the tiles, table and map pins in `pages/case-studies/index.html` and `pages/home.html` |
| Navigation, footer | `partials/header.html`, `partials/footer.html` |
| Colours, type, spacing tokens | `styles/25-base-tokens-and-reset.css` (`:root`), overridden by `styles/60-brand-2026-tokens.css` |

Image paths are relative to `index.html` in HTML and scripts (`assets/images/…`), and relative to
the stylesheet in CSS (`../assets/images/…`).

## Before going live

1. **Two videos are missing.** They were never part of the review file: `airawat-platform-walkthrough.mp4`
   (Platform page) and `airawat-property-tax.mp4` (Property Intelligence demo). The site requests both
   next to `index.html`, so put them in `dist/` or change the paths in `pages/platform.html`,
   `scripts/04-data-field.js`, `scripts/08-data-products.js` and `scripts/41-platform-video.js`.
2. **Log in is front end only.** The four screens (log in, sign up, reset password, email link) check
   the fields and show a "Preview only" message. Nothing is sent. Connect them to the account system in
   `scripts/47-opportunities-and-login.js`.
3. **Remove the review tools.** The floating "Assets to add" button (`partials/review-dock.html`,
   `scripts/29-asset-dock.js`) and the amber "to confirm" tags are for internal review. The quickest
   way to hide them is to add `.dock, .tbc{display:none!important}` to a stylesheet. Keep the dock
   markup unless you also remove the script lines that reference `#dockBtn`, `#dockList` and
   `#notesToggle` (in `scripts/37-case-pages.js`).
4. **External links.** Job descriptions, the apply form and tender documents link to files on
   airawat.org. Check they stay live, or copy them into `assets/docs/`.
5. **Search engines.** The review build had no `noindex` tag and there is none here. Add one to
   `src/index.template.html` if you deploy a preview build.

## Changes made while splitting

* Added `<!doctype html>` (the review file had none, so browsers rendered it in quirks mode). Added one
  rule, `styles/02-standards-mode-fixes.css`, so data tables keep their original line height. Some
  blocks sit a few pixels taller in standards mode. This is expected and not visible at a glance.
* The embedded PDF white paper is now a real file (`assets/docs/`); its download button points to it.
* Fixed a broken image on the Mobility case study (`src="undefined"` in the embedded product card); it
  now falls back to the product thumbnail.
* Every embedded image and font is now a separate file with a descriptive name. The site went from
  35 MB to 16 MB.

## Porting to a framework

Each `pages/*.html` file maps to a page component, the `partials/` to layout components, and the
`scripts/*-data-*.js` files to JSON or CMS collections. The hash router can become real routes: each
section's `data-route` is the path and `data-title` the page title. The interactive pieces are
self-contained scripts that each need their section's markup in place before they run: the hero (`39-hero.js`, WebGL), the
city twin (`35-the-city-twin.js`), the atlas map (`36-atlas.js`), the architecture map
(`33-architecture-map.js`, `42-architecture.js`) and the ecosystem diagram (`26-ecosystem-diagram.js`).
