# Git and GitHub Workflow

This document records the Git and GitHub conventions adopted for Bazar. It covers only project-specific decisions; general Git documentation is linked at the end.

## 1. Branching Strategy

- `main` is the stable branch and should always be working.
- Create a short-lived branch for each task, starting from `main`.
- Keep branches focused on a single task and merge them back into `main` as soon as possible.
- Delete the branch after merging.

## 2. Branch Naming

Use `type/short-subject` in lowercase, without accents, with words separated by hyphens. The available types are `feat`, `fix`, `docs`, `style`, `refactor` and `chore`.

Examples:

- `feat/catalogue-price-filter` — new feature (price filter in the catalogue);
- `fix/checkout-empty-cart` — bug fix (checkout with an empty cart);
- `docs/git-workflow` — documentation;
- `style/mobile-buttons` — styling changes;
- `refactor/customer-area` — code reorganisation;
- `chore/add-gitignore` — maintenance.

## 3. Commit Messages

Follow Conventional Commits: `tipo(escopo): descrição`.

- Write in British English.
- Use the imperative mood in lowercase, with no full stop at the end.
- Keep the subject line under about 72 characters.
- Make small, atomic commits: one logical change per commit.
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `perf`, `chore`, `ci`, `build`.

### Commit body

- Separate the body from the subject with a blank line.
- Use the body when the change needs context: explain **what** changed and **why**, not **how**.
- Prefer short paragraphs or a concise bullet list, wrapped at about 72 characters.
- Record information that is relevant to the project history, such as changes from a previous version, decisions taken and their impact.

Example:

```text
docs(readme): rename project to Bazar and translate to British English

Rewrite the README in British English to reflect the project's current state:
- rename the project and brand to "Bazar";
- credit the original team and record the transition to individual maintenance;
- add project status clarifying that it is a browser-only simulation.
```

## 4. Pull Requests

- Pull requests are optional for this individual project.
- Use them as a self-review step and historical record for larger or riskier changes (`feat/` and `refactor/`).
- For small changes (`docs/`, simple `fix/`, `chore/`), merge directly into `main`.

## 5. Kanban

- Use a lightweight Kanban board, such as GitHub Projects linked to Issues.
- Suggested columns: Backlog → To do → Doing → Done.
- Link each issue to its branch or pull request.
- Skip team ceremonies such as daily meetings or sprints; the board is a personal planning tool.

## 6. Remotes

- `origin` is the only configured remote and the source of truth.
- The original team repository is no longer configured locally; its history remains preserved on GitHub for reference only.
- Do not push to the original team repository.
- Only rewrite published history (for example with `git commit --amend`) when necessary, and always push with `git push --force-with-lease`.
- For deployment, `main` is published through GitHub Pages.

## 7. Further Reading

- [Git documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/en)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [Trunk-Based Development](https://trunkbaseddevelopment.com/)
