# Project State

## Completed

- Rebranded the project from "Jogador 2 Bazar" to "Bazar" across the README, all seven HTML pages and the logo assets (`img/logo.png` and `img/logo-black.png`).
- Updated the contact email to `contacto@bazar.pt` in `contact.html`, `faq.html` and `info.html`.
- Rewrote `README.md` in British English with the project history, current status (browser-only simulation without backend) and documentation link.
- Added `docs/git-workflow.md` with branch naming, commit conventions, pull request practice, Kanban usage, remotes and reference links.
- Removed the `upstream` remote; `origin` (`https://github.com/marqquees/Bazar.git`) is the only remote.
- Created `AGENTS.md` with repository guidance for future sessions.
- Ran a layout audit of the HTML and CSS files, covering duplicated code, Portuguese identifiers, under-used and unused selectors, and recorded the findings.
- Fixed layout bugs: duplicate `sellPhotos` id in `client.html`, missing `.art-gray` colour and the footer year never being filled in.
- Removed dead CSS and the unreferenced `css/customer-area REMOVER/` legacy stylesheets.
- Centralised the design tokens (palette, fonts, pixel unit) in `:root` in `css/style.css`, and removed ID selectors and unnecessary `!important` flags.
- Translated the Portuguese class, id and `data-*` identifiers to English across all pages, the stylesheet and the scripts. Category values (`brinquedo`, `livro`, `utilidade`) and the "Jogador" labels were kept on purpose.
- Extracted the shared navbar, cart and checkout overlays, footer and contact modal into `js/layout.js`, injected into `data-layout` placeholders on all seven pages. The active navbar link is derived from `body[data-page]`.
- Scoped the single-use hero classes to a `.hero` block.
- Segmented the CSS monolith (`css/style.css`) into focused modules imported via `@import`:
  - `css/tokens.css` — PICO-8 palette and font variables (`:root`);
  - `css/global.css` — shared styles (html, body, HUD, navbar, `stage-title`, shared `btn-px`);
  - `css/catalogue.css` — catalogue pages (cards, filters, cart sidebar, pagination);
  - `css/contact.css` — contact page (form, info cards, modal, retro button);
  - `css/about.css` — about page (screen, team, stats, power-ups);
  - `css/info.css` — info page (info-box, item status, deliveries);
  - `css/faq.css` — FAQ page (tabs, accordion, helpdesk);
  - `css/client.css` — customer-area styles (title, tabs, profile, XP bar, thumbnails, lists, photos, messages).
- `css/style.css` remains the single entry point loaded on all seven pages, importing the modules in order and keeping only transversal rules (hero, pixel components, offcanvas cart).
- Removed duplicated `CLIENT.CSS` and `BASE.CSS` sections from `style.css`; all customer-area CSS now lives exclusively in `css/client.css` with a single standardised header and no redundant comments.

## Current status

- Latest commit on `main`: `6588bb0` (`docs: add project state and register it in OpenCode config`).
- Branch `refactor/layout-cleanup` contains the layout refactoring (33 commits on top of `main`, latest `fc259f1`). It is not merged into `main` yet and has not been pushed to `origin`.
- Shared CSS components (`.px-badge`, `.px-thumb`, `.art-*`, `.price`, `.product-meta`, `.icon-link-px`, `.stage-num`) live once in `css/global.css`, section 8. The customer-area status badges now use the pixel style.
- Every CSS module has a numbered index whose entries match the section banners in the file. `css/style.css` lists the modules by file name.
- Known open point: the "Líder" badge on `about.html` still uses the single-use `.badge-leader` class. `global.css` defines it as an alias of `.px-badge`; the HTML change is deferred to the future HTML task.
- Known limitation: the in-app browser preview blocks the CDN stylesheets and scripts (Bootstrap, Bootstrap Icons, Google Fonts) through its Content Security Policy. Checks of Bootstrap-dependent rules (accordion, button focus, modal overflow) were therefore not valid. Repeat them with the CDNs available.
- HTML indentation changes in `about.html`, `catalogue.html`, `client.html`, `contact.html`, `faq.html`, `index.html` and `info.html` are not committed yet; they belong to a future HTML task.
- `main` is the stable branch and `origin` is the only remote.
- `AGENTS.md` and `docs/state.md` provide repository guidance and state tracking for future sessions.
