---
description: "Use when changing Vue components, pages, Pinia stores, routing, i18n, Quasar config, or frontend API wiring."
name: "Frontend"
applyTo: "src/**/*.vue,src/**/*.js,quasar.config.js"
---
# Frontend

Shared architecture rules are in the root `AGENTS.md`. This file adds working detail for edits under `src/`.

- For search, filters, downloads or result tables, edit the owning store first, then the page or component.
- Keep page components to submit orchestration, tab state, visibility state and composition.
- Do not hide new API fetch logic inside presentational components.
- Reuse `boot/axios` and `boot/i18n`; do not create another global client.
- Ticketed downloads poll through `src/stores/ticketPolling.js`. Reuse it instead of writing another polling loop, and keep the backend's `Retry-After` handling there.
- Keep export and download logic in the store that already owns the data.
- Prefer Quasar controls already used in nearby files.
- Changes to `process.env.API`, `publicPath` or the router mode in `quasar.config.js` affect deployment and asset loading; make them only when the task asks for it, and run `pnpm build`.
- After editing, run `pnpm lint`, then check the affected route by hand when possible.
