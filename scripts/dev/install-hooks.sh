#!/usr/bin/env sh
# Installs the Git hooks for this repository:
# - the pre-commit hook (.pre-commit-config.yaml), which checks the AI instruction files;
# - graphify's post-commit, post-checkout, post-merge and post-rewrite hooks, which rebuild the
#   local code graph in graphify-out/ in the background (code only, no LLM).
# Each tool is skipped with a notice when it is not on PATH. Both are installed outside the
# repository: `uv tool install pre-commit` and `uv tool install "graphifyy[all]"`.
set -eu
cd "$(git rev-parse --show-toplevel)"

if command -v pre-commit >/dev/null 2>&1; then
  pre-commit install
else
  echo "pre-commit not found on PATH; skipping (install with: uv tool install pre-commit)"
fi

if ! command -v graphify >/dev/null 2>&1; then
  echo "graphify not found on PATH; skipping graphify git hooks (install with: uv tool install \"graphifyy[all]\")"
  exit 0
fi

graphify hook install

# `graphify hook install` also writes a .gitattributes merge driver for graph.json. That only
# matters when graph.json is committed, and graphify-out/ is git-ignored here. So when
# .gitattributes is untracked and holds nothing but that line, remove it and the driver's config.
if [ -f .gitattributes ] && ! git ls-files --error-unmatch .gitattributes >/dev/null 2>&1 \
  && ! grep -qv 'merge=graphify' .gitattributes; then
  rm -f .gitattributes
  git config --unset merge.graphify.name || true
  git config --unset merge.graphify.driver || true
fi
