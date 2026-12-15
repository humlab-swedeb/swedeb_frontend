# Frontend PR review criteria

Rank findings by observed impact, not diff size.

| Severity | Definition                                                                                          |
| -------- | --------------------------------------------------------------------------------------------------- |
| P0       | Critical defect with immediate severe consequences, such as a secret exposed in a production build. |
| P1       | High-confidence serious regression in an important workflow.                                        |
| P2       | Concrete correctness, compatibility, performance, or test-coverage gap with moderate impact.        |
| P3       | Minor but actionable problem, not a style preference.                                               |

Check the areas the PR changes:

- **Routing and serving:** Check history-mode deep links, refreshes, static asset URLs, and the same-origin `/v1` boundary. A route working in the dev server does not prove it works in a deployed build.
- **Queries and state:** Check shared filters and their request parameters, server-side paging, stale responses after a new search, and the difference between pending, partial, empty, expired, and failed states.
- **API and downloads:** Verify request and response changes against the matching Swedeb API route or OpenAPI docs. Check that query tickets and archive tickets are used for their intended flows, and that copied download links work without the original search state. Never quote a real archive link in a finding.
- **Presentation:** Check changed user-facing text in Swedish and English, plus keyboard interaction and accessible labels when relevant.
- **Validation and rollout:** Look for a test or browser check that exercises the changed behavior. For API contract or asset changes, check frontend/backend version compatibility and which build actually reaches the target environment.

Before reporting a finding, identify a reachable scenario and verify that another safeguard does not prevent it. Anchor it to the most relevant changed line and give the author an actionable fix. Label uncertainty or omit the finding when the evidence is insufficient.
