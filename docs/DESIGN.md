# Frontend Design

The Vue 3 and Quasar SPA handles navigation, filters, and presentation. Swedeb API owns the corpus, runs queries, and stores ticketed results. The browser requests pages of results or downloads an archive; it does not need to hold the full result set to display a table.

## Routing and API Boundary

[Vue Router](../src/router/routes.js) runs in history mode. `MainLayout` hosts the landing and information pages, PDF views, and `/download/:archiveTicketId`. `ToolsLayout` hosts the search tools under `/tools/`. The web host must serve the SPA on direct visits to frontend routes, including a copied download link, without routing `/v1` requests to `index.html`.

[Quasar](../quasar.config.js) builds the SPA for `/` and sets `process.env.API` to `/v1`. The [Axios boot module](../src/boot/axios.js) uses that value as its base URL. From the browser's perspective, the SPA and the API share an origin: the Quasar dev server proxies API calls locally, and in deployment the API serves the bundled SPA.

## Pages, Components, and State

```text
Vue Router -> layout -> page and reusable components
                            |
                            v
                     Pinia tool store -> Axios /v1 -> Swedeb API
                            ^
                            |
                     shared filters (metaDataStore)
```

Pages assemble components and drive the interaction. Pinia tool stores hold query and result state and own the corresponding API requests. For example, start with [kwicDataStore](../src/stores/kwicDataStore.js) for concordance results, [nGramDataStore](../src/stores/nGramDataStore.js) for n-gram results, [speechesDataStore](../src/stores/speechesDataStore.js) for speech search, and [wordTrendsDataStore](../src/stores/wordTrendsDataStore.js) for the chart and its speech results. User-visible strings live in [Swedish](../src/i18n/sv/index.js) and [English](../src/i18n/en-US/index.js) translation files.

[App.vue](../src/App.vue) starts loading metadata when the SPA mounts. [metaDataStore](../src/stores/metaDataStore.js) holds available choices and current selections, including year bounds, party, speaker, gender, office, and chamber. [The filter component](../src/components/metaDataFilter.vue) uses that shared state; tool stores turn the selections into the request format their endpoints expect. Check both the filter component and the consuming stores when changing a filter.

## Ticketed Search and Paging

KWIC, n-grams, speeches, and the speech table opened from word trends use ticketed results. The word-trends chart itself uses a separate request.

1. The tool store submits a query and saves the returned ticket ID.
2. The store polls for status or requests a result page for that ticket. KWIC and n-grams can display partial results while work continues.
3. Table paging requests another slice of the existing ticket; changing the search starts a new query. Keep pending or partial states distinct from a completed empty result.
4. If the API can no longer find the ticket, the tool can report expiry instead of displaying an empty result. The user can submit the search again.

Check the matching endpoint in the API's interactive `/docs` before changing payloads or result fields. The browser-facing code lives here; query execution and retention rules belong to the backend.

## Archive Downloads

A query ticket identifies a set of results. An archive ticket identifies the separate job that prepares a downloadable file. Where a tool offers a bulk archive, its store requests preparation and can use [ticketPolling.js](../src/stores/ticketPolling.js) to wait for readiness. This helper uses `Retry-After` when provided and valid and stops on a terminal error or after a bounded number of attempts.

The [download retrieval page](../src/pages/DownloadRetrievalPage.vue) is a separate entry point. It reads the archive ID from `/download/:archiveTicketId` and polls on its own timer, so it can work in a fresh tab without the original search state. It shows pending, ready, failed, or expired; once ready, the user explicitly starts the file download. Treat copied archive links as credentials while they are valid.

See the [Testing Guide](TESTING.md) for how to exercise these paths and [CI/CD](CI-CD.md) for how the API image gets the SPA.
