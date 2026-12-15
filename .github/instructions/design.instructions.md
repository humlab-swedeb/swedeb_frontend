---
description: "Use when editing docs/DESIGN.md to describe the frontend architecture and its boundary with Swedeb API."
name: "Frontend Design Docs"
applyTo: "docs/DESIGN.md"
---
# Frontend Design Docs

Write for maintainers who need to know where a browser behavior lives and what it depends on.

- Explain routing and the same-origin `/v1` boundary, how pages and components use Pinia stores, and where shared filters are loaded and applied.
- For ticketed flows, distinguish search tickets from archive tickets. Explain who submits, polls, and fetches pages or files, and which states the UI shows. Note differences between tools only when they affect the flow.
- Verify browser behavior against the frontend code and Quasar configuration. Verify API behavior against the matching backend route or generated OpenAPI docs. Link to those sources instead of copying schemas or describing worker internals.
- Describe what runs today. Label proposals and historical behavior as such. Keep small diagrams next to the flows they explain, and update them when those flows change.
- Keep setup in `README.md`, test procedures in `docs/TESTING.md`, and release and deployment steps in `docs/CI-CD.md`. Link to those guides instead of repeating their steps.
