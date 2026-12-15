# Frontend Releases and Deployment

The frontend workflow creates `v<version>` tags and GitHub releases from `main`. It publishes no SPA tarball. It does not publish a frontend container or deploy the website. `swedeb-api` bundles the SPA into its own image at build time, built from a frontend Git ref.

## Branch Promotion

Create feature branches from `dev` and open PRs against `dev`. Promote changes in order: `dev` to `staging` to `main`. There is no `test` branch. Use [Conventional Commits](https://www.conventionalcommits.org/); on `main`, semantic-release uses them to decide whether to cut a release and how to bump the version. See [`.releaserc.yml`](../.releaserc.yml) for the actual rules, including exceptions for scoped commits.

| Branch    | Release behavior                                                           | Git tag / GitHub release |
| --------- | -------------------------------------------------------------------------- | ------------------------ |
| `dev`     | Integration; no release workflow on push                                   | None                     |
| `staging` | No release workflow on push; a staging deploy builds from the branch       | None                     |
| `main`    | Runs semantic-release: version commit, tag and GitHub release with notes   | `v<VERSION>`             |

## Release Workflow

[The release workflow](../.github/workflows/ci-ghcr.yml) runs on pushes to `main` and can be started manually on `main`.

- [semantic-release](../.releaserc.yml) derives the next version from the Conventional Commits. When the commits warrant a release, it commits the updated `CHANGELOG.md`, tags that commit `v<VERSION>` and creates the GitHub release with notes. It builds and attaches no tarball, because the standalone API build builds the SPA from the tag. The workflow needs permission to push the release commit and tag to `main`; if branch protection blocks it, the run fails after versioning. A merge with no release-worthy commits creates no tag.
- Merge `main` back into `dev` after each release so the changelog does not drift.

The workflow builds no SPA and creates no tarball. [`build-assets.sh`](../.github/scripts/build-assets.sh) is not called by any workflow; it builds `dist/spa/` and archives it, for restoring a tarball release if the registry image build returns. The earlier `frontend-staging` pre-release is no longer updated.

The workflow uses Node 22 and pnpm 10.12.1, the versions the API's standalone frontend builder uses. semantic-release 25 requires Node `^22.14.0 || >=24.10.0`, and the lockfile is format 9.

The release workflow does not run the standalone lint command, Vitest, or Cypress. The separate [AI Instructions Check](../.github/workflows/instructions-check.yml) runs on PRs. See [Testing](TESTING.md#before-opening-a-pr) for the checks to run locally.

## How the API Deploys the SPA

| API build path   | Frontend source                                                                                                                                                                                                                                                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Registry image   | The [API Dockerfile](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docker/Dockerfile) downloads a GitHub release tarball during the image build. No tarball is published any more, so this path is unusable until tarball publishing is restored. |
| Standalone image | The [API standalone build](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docker/standalone/build-image) builds the SPA from the ref selected by `FRONTEND_TAG` (default: `staging`). It does not consume frontend release tarballs.                                                                                                                            |

To pin a frontend release, set `FRONTEND_TAG=v<VERSION>` in the API host's build settings; the standalone build resolves a branch or a tag. Check the tag exists on the [releases page](https://github.com/humlab-swedeb/swedeb_frontend/releases) first.

Both put the SPA in `/app/public` in the resulting image. After releasing a frontend tag or promoting a frontend ref, build and roll out an API image that uses it. Restarting a container from the same image will not pick up a newer SPA.

Use the [API Operations Guide](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docs/OPERATIONS.md#deployment-flow) for rollout and [rollback](https://github.com/humlab-swedeb/swedeb-api/blob/staging/docs/OPERATIONS.md#rollback-procedure). Record the input ref or asset and the deployed image. Check `/app/public/.frontend_version` in the running API container; the marker identifies the selected version or ref, not the exact frontend commit. Then run the [browser smoke checklist](checklists/SMOKE_TEST_CHECKLIST.md) against the target URL.
