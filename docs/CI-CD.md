# Frontend Releases and Deployment

The frontend workflow publishes static SPA tarballs to [GitHub Releases](https://github.com/humlab-swedeb/swedeb_frontend/releases). It does not publish a frontend container or deploy the website. `swedeb-api` bundles the SPA into its own image at build time.

## Branch Promotion

Create feature branches from `dev` and open PRs against `dev`. Promote changes in order: `dev` to `test` to `staging` to `main`. Use [Conventional Commits](https://www.conventionalcommits.org/); on `main`, semantic-release uses them to decide whether to cut a release and how to bump the version. See [`.releaserc.yml`](../.releaserc.yml) for the actual rules, including exceptions for scoped commits.

| Branch    | Release behavior                                             | GitHub release tag | Asset                       |
| --------- | ------------------------------------------------------------ | ------------------ | --------------------------- |
| `dev`     | Integration; no release workflow on push                     | None               | None                        |
| `test`    | Creates or updates a rolling pre-release                     | `frontend-test`    | `frontend-test.tar.gz`      |
| `staging` | Creates or updates a rolling pre-release                     | `frontend-staging` | `frontend-staging.tar.gz`   |
| `main`    | Runs semantic-release; the upload step expects a new release | `v<VERSION>`       | `frontend-<VERSION>.tar.gz` |

When checking a rolling pre-release, use the workflow run's commit SHA. The asset is replaced in place, so its name does not identify the build.

## Release Workflow

[The release workflow](../.github/workflows/ci-ghcr.yml) runs on pushes to `test`, `staging`, and `main`. It can also be started manually; choose one of those three branches.

- On `test` and `staging`, the workflow calls the [asset build script](../.github/scripts/build-assets.sh) directly, then creates the pre-release or replaces its asset.
- On `main`, [semantic-release](../.releaserc.yml) prepares the changelog and runs the same script when the commits warrant a release. The GitHub CLI upload step reads `new_release_published` and `new_release_version`, but the checked-in `pnpm semantic-release` step does not explicitly set those outputs. Check that the upload step ran and that the expected tarball is attached; a version tag alone does not confirm publication.

The script runs `pnpm build`, checks `dist/spa/`, and archives its contents. The archive has `index.html` and the compiled assets at its root.

**Toolchain mismatch:** The workflow still pins Node 20 and pnpm 8. The [locked dependencies](../pnpm-lock.yaml) include semantic-release 25, which requires Node `^22.14.0 || >=24.10.0`, and use lockfile format 9. Use the [README prerequisites](../README.md#prerequisites) for local work. If the workflow fails during install or semantic-release startup, check its version pins before debugging the SPA.

The release workflow does not run the standalone lint command, Vitest, or Cypress. The separate [AI Instructions Check](../.github/workflows/instructions-check.yml) runs on PRs. See [Testing](TESTING.md#before-opening-a-pr) for the checks to run locally.

## How the API Deploys the SPA

| API build path   | Frontend source                                                                                                                                                                                                                                                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Registry image   | The [API Dockerfile](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docker/Dockerfile) downloads a GitHub release tarball during the image build. `FRONTEND_VERSION` is a build argument, not a startup setting. The registry build script does not pass it, so the Dockerfile uses `frontend-staging.tar.gz` by default, regardless of the API release branch. |
| Standalone image | The [API standalone build](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docker/standalone/build-image) builds the SPA from the ref selected by `FRONTEND_TAG` (default: `staging`). It does not consume frontend release tarballs.                                                                                                                            |

Both put the SPA in `/app/public` in the resulting image. After publishing a tarball or promoting a frontend ref, build and roll out an API image that uses it. Restarting a container from the same image will not pick up a newer SPA.

Use the [API Operations Guide](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docs/OPERATIONS.md#deployment-flow) for rollout and [rollback](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docs/OPERATIONS.md#rollback-procedure). Record the input ref or asset and the deployed image. Check `/app/public/.frontend_version` in the running API container; the marker identifies the selected version or ref, not the exact frontend commit. Then run the [browser smoke checklist](checklists/SMOKE_TEST_CHECKLIST.md) against the target URL.
