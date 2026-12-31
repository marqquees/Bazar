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

## Current status

- Latest commit on `main`: `6588bb0` (`docs: add project state and register it in OpenCode config`).
- Branch `refactor/layout-cleanup` contains the layout refactoring (six commits on top of `main`, latest `e0d225f`). It is not merged into `main` yet and has not been pushed to `origin`.
- Known open point: the "Líder" badge on `about.html` still uses the single-use `.badge-leader` class, because `.px-badge` is only styled inside `.catalogue` and `.client-page`.
- `main` is the stable branch and `origin` is the only remote.
- `AGENTS.md` and `docs/state.md` provide repository guidance and state tracking for future sessions.
