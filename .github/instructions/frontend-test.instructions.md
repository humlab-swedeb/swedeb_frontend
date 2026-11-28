---
description: "Use when writing or changing Vitest tests for stores, helpers or components."
name: "Frontend Tests"
applyTo: "src/**/__tests__/**,src/**/*.spec.js,src/**/*.test.js"
---
# Frontend Tests

- Tests use Vitest (`pnpm test` runs `vitest run`). There is no separate Vitest config; tests run with Vitest defaults.
- Put a test next to the code it covers in a `__tests__/` folder, named `<module>.spec.js`, as in `src/stores/__tests__/ticketPolling.spec.js`.
- Import from `vitest` explicitly (`describe`, `it`, `expect`, `vi`).
- Test store helpers and pure functions directly. Pass a stub client such as `{ get: vi.fn() }` instead of calling the API, and use `vi.useFakeTimers()` for polling and delays.
- When a test checks user-visible text, read the expected string from `src/i18n/sv/index.js` instead of repeating it.
- CI does not run the tests. Run `pnpm test` yourself and report the result.
