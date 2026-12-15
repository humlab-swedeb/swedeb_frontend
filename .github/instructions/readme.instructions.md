---
description: "Use when editing the root README.md. Keep it a concise overview, quick start, and guide to the frontend documentation."
name: "Frontend README"
applyTo: "README.md"
---
# Frontend README

## Purpose and scope

- Explain what Riksdagsdebatter.se does, identify this repository as its frontend, and make the relationship to Swedeb API clear.
- Keep the steps a new contributor needs to install dependencies, start the app, and verify that it can reach the API. Preserve the existing organization unless the task calls for a rewrite.

## What goes where

- Keep architecture in `docs/DESIGN.md`, test procedures in `docs/TESTING.md`, and release and deployment guidance in `docs/CI-CD.md`. Link to those guides instead of repeating their procedures.
- Link to the backend's setup guide and OpenAPI documentation where needed. Do not copy backend setup steps or endpoint schemas into the frontend README.

## Verify before editing

- Check commands and versions against `package.json`, `pnpm-lock.yaml`, and the relevant workflow or build configuration. Distinguish the supported local toolchain from the versions pinned in CI.
- Check the development port, proxy defaults, and API base path against `quasar.config.js`. Distinguish the local dev proxy from the same-origin API path used by the built app.
- Describe observable behavior. Keep headings plain and avoid unsupported claims about features, coverage, or deployments.
