# AGENTS.md

## Project overview

- Static multi-page site for **Bazar** (second-hand children's toys and items). No backend: authentication, orders, items and sales are browser-only simulations using `localStorage`/`sessionStorage`.
- UI copy and code comments are a mix of Brazilian and European Portuguese. `README.md`, `docs/` and commit messages are in British English.
- Brand name is **Bazar**. Game-themed "Jogador" labels (e.g. "Ficha do Jogador", "Novo Jogador") are intentional and should not be renamed. Contact email is `contacto@bazar.pt`.

## Commands and verification

- There is no `package.json`, build step, test suite, linter or CI. Do not invent npm scripts.
- Preview the HTML files locally. Verify changes manually in the browser (including the console); Bootstrap CSS/JS and icons come from CDNs, so offline preview loses styling/behaviour.

## Architecture and gotchas

- There are seven standalone pages: `index.html`, `catalogue.html`, `about.html`, `info.html`, `faq.html`, `contact.html`, `client.html`. The navbar, footer, contact modal and cart/checkout modal are duplicated in every page; replicate shared markup changes across all seven.
- `js/script.js` is loaded on every page. It holds the hardcoded product list (`produtos` array) and drives product cards, filters, sorting, pagination, cart, checkout, contact forms and footer year. `index.html` and `catalogue.html` render products from that array — do not hardcode product cards in HTML.
- Product category values `brinquedo`, `livro` and `utilidade` are code identifiers used by JS and CSS badge classes; keep them in Portuguese even when editing displayed text.
- Customer area logic lives only on `client.html`, in `js/customer-area/*.js`, and shares the global `window.JB` namespace. Script order in `client.html` matters: `utils.js` first, `startup.js` last; modules react to the `session:changed` event. Accounts, orders (example data) and sales are simulated in the browser; passwords are never stored.
- Do not rename persisted storage keys (`carrinho` and `pixelbau:*`) without a migration; existing users' cart, session and item data depend on them.
- `css/style.css` is the only active stylesheet and already contains the former customer-area styles. `css/customer-area REMOVER/` is legacy and unreferenced; do not load it accidentally.
- Logos `img/logo.png` (white) and `img/logo-black.png` (black) are 904×68 RGBA PNGs with a transparent background and the "BAZAR" wordmark in Press Start 2P. Preserve dimensions and transparency if regenerating them.

## Git workflow

- Follow `docs/git-workflow.md`: create a short-lived branch from `main` named `<type>/<kebab-case-subject>` (`feat`, `fix`, `docs`, `style`, `refactor`, `chore`).
- Use Conventional Commits in British English imperative (`type(scope): description`), adding a body separated by a blank line when context is needed. Merge back into `main` and delete the branch.
- `origin` is the only configured remote (`https://github.com/marqquees/Bazar.git`). Only rewrite published history when necessary, using `git push --force-with-lease`.
