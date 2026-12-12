# ADR 0005: Run action packages through Node.js CI

- Status: accepted
- Date: 2026-12-05
- Partially supersedes [ADR 0002](0002-lightweight-ci-preparation.md).
- Distribution responsibilities in generic CI are superseded by [ADR 0006](0006-normal-ci-and-distribution-maintenance.md).

## Original decision (superseded)

Use `continuous-integration.yml` for applications and action packages. At the
repository root, a package manifest selects one project, preserving workspace
orchestration. Otherwise discover action packages and call the private project
workflow through a matrix. CodeQL and dependency review run once per call.

Default build, lint and test inputs are `auto`. Inspect package capabilities;
explicit commands and engines remain mandatory. Preserve ordinary test script
arguments and add native reporters. Require a custom command for shell
orchestration, hooks or custom reporters, rather than silently dropping them.
Use shell-quote for tokenization and quoting instead of maintaining a parser.

Action packages with a build script follow the committed `dist/index.js`
convention. The normal build verifies output freshness. Common's isolation action
executes the committed bundle on host and container runners. Integration workflows
retain real action scenarios; they no longer repeat source tests or security scans.

## Consequences

Discovery requires a source checkout, partially replacing ADR 0002's checkout-free
preparation. Prebuilt containers are still not started during preparation; automatic
capabilities come from the source mapping. Explicit container checks need no host
application directory. Disabled checks do not require application files.

GitHub matrix outputs represent only the last successful invocation. Expose package
and build outputs only for one project; reject npm packaging across independently
discovered actions. Workspace package aggregation within one project is unchanged.

Keep read-only dependency rebuilds separate from CI and the trusted workflow_run
writer. A stale distribution must fail CI while the repair builder can succeed.
The writer never checks out or executes pull request code.

## Revised decision: native caller matrix

The extra internal workflow duplicated the public input contract and introduced
project discovery that GitHub's caller matrix already handles. Remove that layer.
Keep one `continuous-integration.yml` implementation and select each independent
package with its existing `working-directory` input. Repository callers list their
packages once in a native matrix and enable security scans on its first entry.

Package scripts still select optional checks. Explicit commands remain required.
Normal builds verify committed bundles; the existing isolation action tests them.
No extra public inputs, shared package or custom matrix generator are introduced.
Adding an action package requires adding its directory to the caller matrix.
