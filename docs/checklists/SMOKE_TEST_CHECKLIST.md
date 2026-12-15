# Browser Smoke-Test Checklist

Use this after rolling out a frontend build or before handing off changes to a browser flow. Test the deployed URL when checking packaging or routing; the dev server cannot verify how the deployed host serves deep links. For backend and worker diagnostics, use the [API smoke checklist](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docs/checklists/SMOKE_TEST_CHECKLIST.md).

## Setup

- [ ] Record the target URL, expected frontend build or commit, and the API environment and corpus version if known.
- [ ] Open a fresh tab with the browser's Network panel available. Pick a query and filters with known hits in the target corpus. Use a small result set for archive checks and a set large enough to have a second page for paging checks.

## Routing and Filters

- [ ] Open `/`, then visit `/tools/kwic` directly and reload it. Both load the SPA rather than an HTTP 404. Check that JavaScript and CSS assets load.
- [ ] Confirm `/v1/metadata/start_year` returns a year, not HTML. Open the filters, check that metadata choices populate, then apply and clear a party or year filter. Verify that the query reflects the selection.

## Results and Ticket States

- [ ] Run a representative ticketed search. If the request takes long enough to show loading or partial results, verify the table does not show a completed empty result while waiting.
- [ ] Go to the next results page. Check that rows change and that the current ticket is reused. Submit a different search and verify that it starts a new ticket.
- [ ] Where the change affects expiry, use a test environment and request another page after the ticket expires. Verify that the UI reports expiry rather than no matches and that a fresh search works.
- [ ] Check the tools affected by the change: KWIC context, the n-gram table, the speeches table, or opening the speeches behind a word-trend chart result.

## Downloads

- [ ] Request a small bulk archive from an affected tool. Wait for it to be ready and check that the downloaded file opens and contains the expected results.
- [ ] Where the UI offers a copy-link action, open the copied link in a fresh tab without running the search again. Confirm the page offers the download when the archive is ready.
- [ ] Open `/download/not-a-valid-ticket` and confirm the page reports expiry or not found instead of remaining stuck on loading. Do not copy real archive links into bug reports.

Report the environment, query, expected and actual behavior, and relevant request status when a check fails. Note any scenarios you could not exercise.
