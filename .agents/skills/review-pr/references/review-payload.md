# Draft review JSON format

Use a UTF-8 JSON file outside the repository. Replace the sample PR number, SHA, and findings with the verified target and reviewed diff. Use the full `headRefOid`.

```json
{
  "repository": "humlab-swedeb/swedeb_frontend",
  "pr_number": 123,
  "head_sha": "0123456789abcdef0123456789abcdef01234567",
  "summary": "AI-assisted review. A new search can display the previous ticket's results.",
  "findings": [
    {
      "id": "F1",
      "severity": "P2",
      "path": "src/stores/nGramDataStore.js",
      "line": 42,
      "side": "RIGHT",
      "body": "[P2] If the previous page request finishes after a new search starts, its response can replace the new rows. Ignore responses whose ticket is no longer active."
    }
  ]
}
```

- Each finding needs a changed file and a line in a diff hunk. `RIGHT` uses the new-file line for additions or context; `LEFT` uses the old-file line for deletions or context.
- Finding IDs and severities are local to the preview. GitHub receives the summary and each selected finding's `body`, `path`, `line`, and `side`.
- The publisher does not adjust the summary when selecting findings. Make the summary match the approved selection.
- If GitHub omits a file's patch, the helper cannot verify its inline anchors and refuses publication. Publication is one `COMMENT` review, never `APPROVE` or `REQUEST_CHANGES`.
