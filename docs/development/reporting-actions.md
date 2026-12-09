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

Commit the updated distribution. The Node.js continuous-integration workflow
runs each action package selected by the caller's native GitHub matrix.
Add new package directories to the matrix in `__checks.yml`. Distribution checks
apply to any package with a tracked `dist/index.js` and an enabled build. No action
manifest is required. Ignored build output and nested workspace distributions do
not opt the parent project into bundle checks. The workflow verifies committed
output and tests isolated bundles on a host and in a Node.js container after a
successful build. Deleting committed output still fails the freshness check.
The normal test script supplies file selection and runner options; CI adds native
reporters. Distribution contract tests load the supplied `ACTION_ENTRYPOINT`.
Keep `test:distribution` only for a different bundle contract suite. Repository
security checks run once.
Normal PR CI uploads successful build output before the stale-distribution check.
The [trusted writer](../../.github/workflows/__commit-action-distributions.yml)
validates and commits it for allowed dependency PRs; no separate rebuild runs.
Dedicated lint and test workflows verify actual native report retention.
The outer `publish-ci-reports.yml` workflow handles publication.
See the [lint action](../../actions/lint/README.md) and
[test action](../../actions/test/README.md) for report generation, and the
[continuous integration workflow](../../.github/workflows/continuous-integration.md#report-publication)
for publication.
