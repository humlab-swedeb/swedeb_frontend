# Swedeb Frontend – Agent Guide

Vue 3 + Quasar single-page app (riksdagsdebatter.se) for Swedish parliamentary debates (1867–present, SWERIK project data). It calls the Swedeb API through a same-origin `/v1` endpoint, with state in Pinia stores, HTTP through Axios and text through vue-i18n.

> The full list of scoped instruction files is in `.github/AGENTS.md`.

## Repository Structure

- `src/pages/`: route-level screens. `src/layouts/`: `MainLayout.vue` and `ToolsLayout.vue`.
- `src/components/`: reusable UI pieces. `src/composables/`: shared composition functions.
- `src/stores/`: Pinia stores (API requests, downloads, query-string building, shared state) and `ticketPolling.js`, the shared helper for polling ticketed downloads. Tests are in `src/stores/__tests__/`.
- `src/router/routes.js`: route table; `src/router/index.js` sets `document.title` from `meta.title`.
- `src/boot/`: Axios (`axios.js`), i18n, analytics, and `error-handler.js`, which only suppresses harmless ResizeObserver errors.
- `src/i18n/sv/index.js` and `src/i18n/en-US/index.js`: translations.
- `src/css/app.sass` and the Quasar variable files: shared theme.
- `quasar.config.js`: build, router mode, `publicPath`, the `API` env value and the dev proxy.
- `.github/workflows/ci-ghcr.yml`, `.github/scripts/build-assets.sh`, `.releaserc.yml`, `docs/CI-CD.md`: release and asset packaging.

## Documentation and Code

- `package.json` and `quasar.config.js` decide scripts, runtime env, routing mode and build config. `docs/CI-CD.md`, `.releaserc.yml`, the workflow and `build-assets.sh` decide release behavior. If a document disagrees with them, follow them and report the difference.
- `CHANGELOG.md` is release history, not guidance. `docs/archived/` is historical background only.
- Do not use generated output in `.quasar/` or `dist/` as a source, and do not edit it.

## Architecture Rules

- **Pages** handle composition and page flow only. Reusable presentation goes in `src/components/`.
- **Stores own data**: cross-page state, API fetches, export and download logic, and query-string building live in Pinia stores. Do not add API calls to components when a store already owns that tool's data. Reuse a store before creating a new one.
- **Tool stores**: `metaDataStore` (metadata filters and shared query parameters), `wordTrendsDataStore`, `kwicDataStore`, `speechesDataStore`, `nGramDataStore`, `innerNGramDataStore` (speeches table inside an n-gram result), `pdfDataStore`, `downloadDataStore`, `feedbackDataStore`. They are Pinia option stores (`state`, `actions`); extend that pattern.
- **API**: every request goes through `src/boot/axios.js`, whose base URL is `process.env.API` (`/v1` in `quasar.config.js`). Keep that same-origin assumption, `publicPath` and the router mode (`history`) unless the task explicitly changes deployment.
- **Backend contract**: before changing request parameters or response handling, read the matching Swedeb API endpoint. When response fields change, update the column maps, downloads, charts and tables in the owning store.
- **Routes**: add or change routes in `src/router/routes.js`, set `meta.title` on user-facing pages, and keep the `/tools/...` structure.
- **i18n**: user-visible text belongs in `src/i18n/`. Add each new key to both `sv` and `en-US`, and use `$t(...)` instead of hard-coded strings.
- **Styling**: broad theme changes go in `src/css/app.sass` and the Quasar variable files. Avoid inline styles unless the surrounding file already uses them.

## Code Conventions

- JavaScript and Vue single-file components only. Do not introduce TypeScript unless the task includes it.
- 2-space indentation; follow the ESLint (`eslint.config.mjs`) and Prettier rules.
- Prefer Quasar components already used nearby, and the existing import aliases (`src/...`, `boot/...`).
- Match the surrounding component style; the repository mixes `<script setup>` components with store-driven state. Avoid large refactors during small fixes.

## Commands

```bash
pnpm dev                 # dev server
pnpm lint                # ESLint
pnpm format              # Prettier (writes files)
pnpm test                # Vitest unit tests
pnpm cypress run         # Cypress end-to-end tests (needs pnpm dev running)
pnpm build               # production build
pnpm check:instructions  # AI instruction checks (read-only)
```

Use `pnpm`; CI installs from `pnpm-lock.yaml`. A `package-lock.json` is also tracked; do not update it or use `npm` or `yarn`.

## Validation Before Finishing

- `pnpm lint` after JS or Vue changes.
- `pnpm test` after changing a store or helper that has Vitest tests (`src/stores/__tests__/`).
- `pnpm cypress run` after changing a page or flow covered by `cypress/e2e/` (start page, KWIC, n-gram search). It needs the app at `http://localhost:8080` (`pnpm dev`) and a reachable API.
- `pnpm build` after route, boot, config, dependency or packaging changes.
- CI does not run lint, Vitest or Cypress; it only builds and releases. Check affected pages, filters and downloads by hand when no test covers them.
- Report any backend dependency, missing validation or remaining risk in the handoff.

## Common Implementation Tasks

- **Tool behavior**: start in the owning store, then the page or component that renders it.
- **Filters**: read `src/components/metaDataFilter.vue`, `src/components/toolsFilters.vue` and `src/stores/metaDataStore.js` together.
- **Layout or navigation**: read both layouts and `routes.js` before editing.
- **Text or labels**: check whether the string is translated before editing the template.
- **README**: before editing the root `README.md`, read [the README rule](.github/instructions/readme.instructions.md).
- **Frontend design guide**: before editing `docs/DESIGN.md`, read [the design documentation rule](.github/instructions/design.instructions.md).
- **Release or deployment**: read `docs/CI-CD.md`, `.releaserc.yml`, the workflow and `build-assets.sh` together.
- **Pull request review**: use the [review-pr skill](.agents/skills/review-pr/SKILL.md) to review a frontend PR and preview any comments before publication.
- **New files**: Claude Code loads a path rule when it reads a matching file, which may not happen when a task only creates files. Before creating a component, page, store or test, read `.github/instructions/frontend.instructions.md`, and for a test also `frontend-test.instructions.md`. Before creating a script or workflow, read `tooling.instructions.md`. For Cypress tests, use the `cypress-author` skill.

## Git Workflow and Releases

- Feature branches merge into `dev` through pull requests. Promotions run in order `dev` → `staging` → `main`, each as a pull request from one branch into the next. There is no `test` branch. Pushes to `staging` and `main` start the release workflow. A push to `main` runs semantic-release, which tags `v<version>`; `swedeb-api` builds its image on the deploy server from the frontend ref in `FRONTEND_TAG`: the `staging` branch or a `v<version>` tag.
- Commits use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`); semantic-release derives the version from them.
- Before creating an issue or preparing a commit, read `.github/instructions/github-workflow.instructions.md`.

## Scoped Instructions

`.github/instructions/` is the source for rules about particular files and tasks. VS Code Copilot matches them to files with `applyTo`; in some session types the agent gets only a list and has to read the rule itself. `.claude/rules/` is generated from it for Claude Code (`applyTo` becomes `paths`). Edit only the sources, then run `pnpm claude-rules`. `pnpm check:instructions` checks the generated files and the paths in instruction files without changing anything; the pre-commit hook (`pnpm install-hooks`) and CI run the same checks. `github-workflow` has no `applyTo` because it applies to a task, not to files: read it directly before creating an issue or preparing a commit. `writing-style` also applies to PR text and issues, which no file pattern matches: read it directly for those.

In a Claude Code session started in another repository, with this one added through `--add-dir` or `/add-dir`, Claude Code does not attach the path rules in `.claude/rules/` for files here. This file loads there only when `CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1` is set. Before reading or editing a file in this repository from such a session, read the matching `.github/instructions/` file directly; `.github/AGENTS.md` lists them.

## graphify

graphify-out/ holds a local knowledge graph of the codebase (JavaScript and Vue files). It is git-ignored. It is a navigation aid: if it conflicts with source or tests, trust the source. graphify is optional; when it is not installed (`command -v graphify` finds nothing), skip this section.

- When graphify-out/graph.json exists and you need to find code or learn how parts of it relate, run `graphify query "<question>"` before your first grep, search or source-file read. Then read raw files only for lines the graph or an earlier read located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts.
- You do not need the graph when you already know which files to read, for questions about documentation, configuration, CI or AI instruction files, or to search for exact text.
- Put these two rules in every subagent prompt that explores code.
- Before your first graph query in a session, check that the graph is usable:
  - If `graphify hook status` reports a hook as `not installed`, tell the user and suggest `pnpm install-hooks`. Do not install hooks yourself.
  - If graphify-out/graph.json is missing, or older than the latest commit (compare its modification time with `git log -1 --format=%ct`), run `pnpm graphify:update` first. A stale graph usually means the hooks are missing or a background rebuild failed; mention it to the user.
- Git hooks rebuild the graph after each commit. Run `pnpm graphify:update` yourself only when you need to query code you changed but have not committed.
- Run `pnpm graphify:semantic` (LLM calls) only when the user asks.
- `pnpm status` is a read-only check of graphify, the git hooks, the generated rules and branch promotion; it lists the command for each action needed.
- For the wiki, the graph report and ambiguous node names, see "graphify" in `.github/instructions/tooling.instructions.md`.
