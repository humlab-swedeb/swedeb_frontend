# Frontend Testing

Use Vitest for store and helper behavior that can be tested without an API, Cypress for browser flows against a running app, and the [browser smoke checklist](checklists/SMOKE_TEST_CHECKLIST.md) for deployed builds and workflows the automated tests do not cover.

## Unit Tests with Vitest

```bash
pnpm test
pnpm test src/stores/__tests__/ticketPolling.spec.js
```

`pnpm test` runs Vitest once. [vitest.config.mjs](../vitest.config.mjs) discovers `.spec.js` and `.test.js` under `src/` and defines the `src` and `boot` aliases separately from Quasar. Keep new store tests next to their modules in `__tests__/`.

The [polling tests](../src/stores/__tests__/ticketPolling.spec.js) and [n-gram archive tests](../src/stores/__tests__/nGramDataStore.spec.js) use stubbed API responses and fake timers. For new polling or download behavior, stub the API and test the transition that matters, such as pending to ready, a terminal error, or expiry. These tests do not establish that a deployed backend accepts the same requests.

## Browser Tests with Cypress

1. Start a reachable Swedeb API with corpus data. Use the [local setup](../README.md#local-development-setup) to start `pnpm dev` in a separate terminal.
2. Check that `http://localhost:8080/v1/metadata/start_year` returns a year through the dev proxy. [Cypress](../cypress.config.js) uses `http://localhost:8080` as its base URL.
3. Run all specs headlessly, select one spec, or open the interactive runner:

   ```bash
   pnpm cypress run
   pnpm cypress run --spec cypress/e2e/kwic.cy.js
   pnpm cypress open
   ```

The [Cypress specs](../cypress/e2e/) cover the landing page and selected search flows, including KWIC and n-grams. Specs that assert specific hits or counts depend on the corpus behind the API. Record the environment and data you used when reporting a failure and check the API response before updating an expectation.

Use `data-test` attributes and the [getByData command](../cypress/support/commands.js) for stable selectors. Where a spec stubs a browser action such as opening a window, it verifies the action was requested, not that a real download or navigation succeeded.

## Before Opening a PR

| Change                                                        | Local check                                                                         |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| JavaScript or Vue code                                        | `pnpm lint`                                                                         |
| Store, polling, or helper behavior                            | `pnpm test`                                                                         |
| A flow covered by a browser spec                              | Run the relevant Cypress spec against a reachable API                               |
| Routing, boot code, configuration, dependencies, or packaging | `pnpm build`                                                                        |
| A browser flow without automated coverage                     | Use the relevant items in the [smoke checklist](checklists/SMOKE_TEST_CHECKLIST.md) |

The [release workflow](../.github/workflows/ci-ghcr.yml) does not run the standalone lint command or either test suite. The [PR instruction check](../.github/workflows/instructions-check.yml) only checks agent instruction files. Report the checks you ran, the backend you used for integration checks, and any checks you skipped.

## Troubleshooting

- **Cypress cannot load the base URL:** confirm `pnpm dev` is running and accepting connections on port `8080`.
- **The app loads but filters or results are missing:** inspect `/v1` requests in the browser's Network panel. If the response is HTML or the proxy cannot connect, check the proxy target and whether the backend is listening. If the API responds but a query fails, check the API logs and data version.
- **A unit test cannot resolve a Quasar alias:** compare the aliases in [vitest.config.mjs](../vitest.config.mjs) and [quasar.config.js](../quasar.config.js). Vitest does not load the Quasar configuration.
