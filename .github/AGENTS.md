# `.github/` — Agent Guide

This directory holds Copilot and Codex instruction files, the release workflow and build scripts.

> Shared rules are in the root [`AGENTS.md`](../AGENTS.md). Read that file first. This file adds the instruction index below, which tools that do not attach rules by path (such as Codex) need.

## Instruction file index

Read the matching file before working in its area.

| File | When to read it |
|---|---|
| `instructions/coding-practices.instructions.md` | Any change (loaded for every file) |
| `instructions/design.instructions.md` | Editing `docs/DESIGN.md` |
| `instructions/frontend.instructions.md` | Editing Vue, JavaScript or `quasar.config.js` |
| `instructions/frontend-test.instructions.md` | Writing or changing Vitest or Cypress tests |
| `instructions/readme.instructions.md` | Editing the root `README.md` |
| `instructions/tooling.instructions.md` | Editing `package.json` scripts, scripts, hooks or workflows; using graphify |
| `instructions/writing-style.instructions.md` | Writing docs, comments, issue or PR text |
| `instructions/github-workflow.instructions.md` | Creating a GitHub issue or preparing a commit |
