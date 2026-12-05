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

Commit the updated distribution. Common's
[`test-action-distributions.yml`](https://github.com/hoverkraft-tech/ci-github-common/blob/main/.github/workflows/test-action-distributions.md)
discovers action manifests with a build script, rebuilds once and verifies the
committed output. It tests isolated bundles on a host and in a Node.js container,
using `test` by default. Keep `test:distribution` only for a different suite.
Dedicated lint and test workflows verify actual native report retention.
The outer `publish-ci-reports.yml` workflow handles publication.
See the [lint action](../../actions/lint/README.md) and
[test action](../../actions/test/README.md) for report generation, and the
[continuous integration workflow](../../.github/workflows/continuous-integration.md#report-publication)
for publication.
