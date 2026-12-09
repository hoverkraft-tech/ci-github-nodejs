# Maintaining reporting actions

The lint and test actions each own their report definition builder, tests,
lockfile and bundle. They compose Common's public preparation action through `uses:`.
Neither action imports another action's source or depends on a shared local package.

The lint builder describes lint selectors and the measured project. The test
builder describes native test results, optional coverage, and completed shard
merges. Both retain source mapping; Common's preparation action validates and normalizes reports using upstream libraries.

From the repository root, `make setup` installs locked action dependencies,
`make test` runs source tests and `make build` regenerates bundles. `make ci`
performs setup, tests, distribution freshness checks and linting. It propagates
failures without applying fixes. Use `make lint-fix` or `make deps-audit` explicitly.
Fixture projects install dependencies in their dedicated integration workflows;
they retain their original npm, pnpm or Yarn lockfiles.

After editing one action, test and rebuild that action:

```bash
npm ci --ignore-scripts --prefix actions/test
npm test --prefix actions/test
npm run build --prefix actions/test
```

Action tests live beside the class or action metadata they exercise. Each action
package owns its native-engine test dependencies and fixtures; workflow contract
tests stay under `tests/continuous-integration`. The package's `prebuild` script
cleans generated output before `build` invokes the bundler.

Commit the updated distribution. The [action CI workflow](../../.github/workflows/action-ci.md)
runs bundled action packages selected by the caller's native GitHub matrix.
Add new bundled packages to its matrix in `__checks.yml`; packages without a bundle
use the generic continuous-integration workflow. Each directory appears once.
Action CI delegates build, lint and source tests to generic CI, then restores its
build artifact to verify committed output. It does not rebuild. Missing output or
deleted chunks fail validation. Independent host and Node.js container jobs test
the committed bundle in isolation.
The normal test script supplies file selection and runner options; CI adds native
reporters. Distribution contract tests load the supplied `ACTION_ENTRYPOINT`.
Keep `test:distribution` only for a different bundle contract suite. Repository
security checks run once.
Action CI collects successful build output before the stale-distribution check,
including when other checks fail.
The [trusted writer](../../.github/workflows/__commit-action-distributions.yml)
validates and commits it for allowed dependency PRs; no separate rebuild runs.
Dedicated lint and test workflows verify actual native report retention.
The outer `publish-ci-reports.yml` workflow handles publication.
See the [lint action](../../actions/lint/README.md) and
[test action](../../actions/test/README.md) for report generation, and the
[continuous integration workflow](../../.github/workflows/continuous-integration.md#report-publication)
for publication.
