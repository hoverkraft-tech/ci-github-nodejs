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

Run `npm run test:watch --prefix actions/test` while editing. Each package's
`test` script limits coverage to its own sources. The Node.js test preset
selects reporters and output paths in CI.

Action tests live beside the class or action metadata they exercise. Each action
package owns its native-engine test dependencies and fixtures; workflow contract
tests stay under `tests/continuous-integration`. The package's `prebuild` script
cleans generated output before `build` invokes the bundler.

Commit the updated distribution. Every package in the native matrix calls the generic Node.js
`continuous-integration.yml`. Bundled packages request the ordinary build artifact
with `build: '{"artifact":"dist"}'`. Package scripts define build, lint and tests.
The first matrix job runs [CodeQL](../../.github/codeql/config.yml) once for
the repository and reviews dependencies on pull requests. CodeQL scans JavaScript
and TypeScript sources and excludes generated bundles. Dedicated integration workflows
exercise the committed bundles through their public action interfaces.

After the package matrix, Common's existing `action-distributions.yml` compares
those build artifacts with committed output, including added and deleted chunks.
It neither rebuilds nor uploads another artifact. Its trusted `workflow_run`
caller can commit the same output for authorized dependency PRs. Test and build
jobs receive no writer credentials. See the
[distribution workflow](https://github.com/hoverkraft-tech/ci-github-common/blob/main/.github/workflows/action-distributions.md)
for setup, path restrictions and recovery.

Dedicated lint and test workflows verify actual native report retention.
The outer `publish-ci-reports.yml` workflow handles publication.
See the [lint action](../../actions/lint/README.md) and
[test action](../../actions/test/README.md) for report generation, and the
[continuous integration workflow](../../.github/workflows/continuous-integration.md#report-publication)
for publication.

## CI testing strategy

Keep each action's implementation and tests together. Use a PascalCase file
for each class and keep the entry point focused on inputs, outputs and errors.
Group native Node.js cases with `describe` and `it`. Separate fixture setup,
the operation and checks of its observable result. Use `t.after` for cleanup.

Use `Arrange -`, `Act -` and `Assert -` step names in the dedicated action
workflows. Verify observable outputs and expected failures. Run necessary
`Cleanup -` steps even when assertions fail.
