# Riksdagsdebatter.se Frontend

This repository contains the frontend application for [Riksdagsdebatter.se](https://riksdagsdebatter.se/), a website for searching and analyzing the debates of the Swedish Parliament 1867-2022.

## Features

- **Full-text search** across 150+ years of parliamentary debates (1867-2022)
- **Interactive visualizations** - Word trends, speaker statistics, and temporal analysis
- **Advanced filtering** - Filter by party, speaker, gender, office, date range, and topics
- **KWIC concordance** - Keyword-in-context view with configurable context windows
- **N-gram analysis** - Explore word patterns and collocations
- **Export capabilities** - Download results to Excel/CSV formats
- **Multilingual support** - Swedish and English interface
- **Responsive design** - Works on desktop, tablet, and mobile devices

## Technology Stack

This project is a modern single-page application (SPA) built with a focus on rich data visualization and a responsive user interface. The core technologies used are:

- **[Vue.js (v3)](https://vuejs.org/)**: A progressive JavaScript framework for building user interfaces.
- **[Quasar Framework (v2)](https://quasar.dev/)**: A high-performance Vue.js framework that allows us to build a responsive SPA, with a rich set of pre-built UI components.
- **[Pinia](https://pinia.vuejs.org/)**: The official state management library for Vue.js, used to manage application-wide state in a simple and intuitive way.
- **[Axios](https://axios-http.com/)**: A promise-based HTTP client used for all communication with the backend API to fetch debate data and metadata.
- **[Highcharts](https://www.highcharts.com/) & [ApexCharts](https://apexcharts.com/)**: Two powerful charting libraries used to create interactive and visually appealing data visualizations, such as timelines and statistical charts.
- **[pnpm](https://pnpm.io/)**: A fast, disk space-efficient package manager for Node.js.

## Documentation

- [Frontend design](docs/DESIGN.md): routing, shared filters, ticketed searches, and downloads.
- [Testing guide](docs/TESTING.md): unit tests, end-to-end tests, and checks before opening a PR.
- [Browser smoke checklist](docs/checklists/SMOKE_TEST_CHECKLIST.md): manual checks for a local or deployed build.
- [Releases and deployment](docs/CI-CD.md): branch promotion, frontend release assets, and how the API deployment picks them up.

## Related Repositories

- **[Swedeb API](https://github.com/humlab-swedeb/swedeb-api)** - Backend API built with FastAPI and Corpus Workbench (CWB)
- **[Sample Data](https://github.com/humlab-swedeb/sample-data)** - Test data and corpus samples for development
- **[pyriksprot](https://github.com/welfare-state-analytics/pyriksprot)** - Python tools for processing parliamentary data

## Getting Started

### Prerequisites

- **A current Node.js 22.x release (at least 22.14) and pnpm 10.12.1.** This matches the Node line and pnpm version used by the API's [standalone frontend builder](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docker/standalone/Dockerfile). The [release workflow](docs/CI-CD.md#release-workflow) still pins older versions; don't use those pins for local setup.
- **Swedeb API** reachable on `http://localhost:8000` for the default dev setup. See the [API's local debug modes](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docs/DEVELOPMENT.md#local-debug-modes) for running the backend with a separate frontend dev server or serving a locally built SPA from the API.

### Local Development Setup

```bash
git clone https://github.com/humlab-swedeb/swedeb_frontend.git
cd swedeb_frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:8080](http://localhost:8080). With the backend running, check [http://localhost:8080/v1/metadata/start_year](http://localhost:8080/v1/metadata/start_year) through the dev proxy. It should return a year, not an HTML page or a proxy error.

### API Configuration

The browser sends API requests to `/v1` on the same origin as the app. In development, [Quasar](quasar.config.js) proxies those requests to `http://localhost:8000` by default. Change the proxy target in `quasar.config.js` if you're using an API on another port or a deployed API.

To disable the proxy, run `USE_API_PROXY=0 pnpm dev`. This does not change the browser's API URL; use it only if you don't need API calls or if another server handles `/v1` on the browser's origin.

`pnpm build` writes the SPA to `dist/spa/`. The build sets the API base path to `/v1` in `quasar.config.js`; the production host must serve the API at that path and serve the SPA for direct visits to frontend routes.

### Project Structure

```
src/
├── pages/          # Route-level screen components
├── layouts/        # Top-level page layouts (MainLayout, ToolsLayout)
├── components/     # Reusable UI components
├── stores/         # Pinia state management stores
├── router/         # Vue Router configuration
├── i18n/           # Translation files (Swedish/English)
├── boot/           # App initialization (axios, i18n, analytics)
├── css/            # Global styles and theme customization
└── assets/         # Static assets (images, fonts)
```

### Common Commands

```bash
pnpm build        # Build the SPA into dist/spa/
pnpm lint         # Run ESLint
pnpm format       # Format files in place with Prettier
pnpm test         # Run Vitest unit tests once
```

See the [Testing Guide](docs/TESTING.md) for Cypress setup and what to run before opening a PR.

### Optional Repository Tooling

Install [pre-commit](https://pre-commit.com/) and graphify (a local code graph for AI coding agents) as uv tools with `uv tool install pre-commit` and `uv tool install "graphifyy[all]"`. Then run `pnpm install-hooks` once. `pnpm graphify:semantic` also needs an OpenAI-compatible LLM server, set with `REPO_SCRIPTS_DEFAULT_PROVIDER_TYPE`, `REPO_SCRIPTS_DEFAULT_PROVIDER_BASE_URL`, `REPO_SCRIPTS_DEFAULT_MODEL` and `REPO_SCRIPTS_DEFAULT_PROVIDER_KEY` in the environment or in the git-ignored `.env`.

```bash
pnpm claude-rules        # Regenerate .claude/rules/ from .github/instructions/
pnpm check:instructions  # Check AI instruction files (read-only; needs python3)
pnpm install-hooks       # Install the pre-commit and graphify Git hooks (one-time)
pnpm graphify:update     # Rebuild the local code graph in graphify-out/ (needs graphify)
pnpm graphify:semantic   # Add documents and community names to the graph (LLM calls; settings in .env)
pnpm status              # Read-only check of graphify, Git hooks, generated rules and branches
```

`.claude/rules/` is generated: after editing `.github/instructions/`, run `pnpm claude-rules` and commit both. The `AI Instructions Check` workflow runs `check:instructions` on every pull request.

### Dependencies

Built with **Vue 3**, **Quasar Framework**, **Pinia** (state management), **Axios** (API client), and charting libraries (**Highcharts**, **ApexCharts**). Uses **pnpm** for package management and **semantic-release** for automated versioning.

See [package.json](package.json) for the complete dependency list.

## Contributing

Create a feature branch from `dev` and open your PR against `dev`. Use [Conventional Commits](https://www.conventionalcommits.org/) and report which checks you ran. See the [release guide](docs/CI-CD.md#branch-promotion) for the promotion order.

## Acknowledgments

This project is built on data from the [SWERIK project](https://github.com/swerik-project) (Swedish Parliamentary Records in the Digital Age), which provides digitized and structured parliamentary data spanning over 150 years.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 Humlab, Umeå University
