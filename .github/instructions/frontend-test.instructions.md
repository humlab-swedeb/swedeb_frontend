---
description: "Use when writing or changing Vitest unit tests or Cypress end-to-end tests."
name: "Frontend Tests"
applyTo: "src/**/__tests__/**,src/**/*.spec.js,src/**/*.test.js,cypress/**/*.js"
---
# Frontend Tests

## Vitest unit tests

- `pnpm test` runs `vitest run`. `vitest.config.mjs` collects `src/**/*.{spec,test}.js` and repeats Quasar's `src` and `boot` import aliases; add any other alias a tested module imports there.
- Put a test next to the code it covers in a `__tests__/` folder, named `<module>.spec.js`, as in `src/stores/__tests__/ticketPolling.spec.js`.
- Import from `vitest` explicitly (`describe`, `it`, `expect`, `vi`).
- Test store helpers and pure functions directly. Pass a stub client such as `{ get: vi.fn() }` instead of calling the API, and use `vi.useFakeTimers()` for polling and delays.
- When a test checks user-visible text, read the expected string from `src/i18n/sv/index.js` instead of repeating it.

## Cypress end-to-end tests

- Specs are in `cypress/e2e/` and named `<area>.cy.js`. Custom commands are in `cypress/support/commands.js`.
- `cypress.config.js` expects the app at `http://localhost:8080`, so start `pnpm dev` first; the tests also need a reachable API. Run with `pnpm cypress run`, or `pnpm cypress open` for the interactive runner.
- Select elements with `cy.getByData("<name>")`, which matches a `data-test` attribute. Add `data-test` to the component instead of selecting by CSS class or text.
- The `cypress-author`, `cypress-explain` and `cypress-docs` skills cover writing, explaining and looking up Cypress tests.

## Reporting

CI runs neither suite. Run the relevant one yourself and report the result, or say that it was not run.
