# Maintaining reporting actions

The lint and test actions each own their report definition builder, tests,
lockfile and bundle. They compose Common's public preparation action through `uses:`.
Neither action imports another action's source or depends on a shared local package.

The lint builder describes lint selectors and the measured project. The test
builder describes native test results, optional coverage, and completed shard
merges. Both retain source mapping; Common's preparation action validates and normalizes reports using upstream libraries.

After editing an action, test and rebuild that action:

```bash
npm ci --ignore-scripts --prefix actions/test
npm test --prefix actions/test
npm run build --prefix actions/test
```

Commit the updated distribution. Common's
[`test-action-distributions.yml`](https://github.com/hoverkraft-tech/ci-github-common/blob/5.0.0/.github/workflows/test-action-distributions.md)
discovers bundled actions, runs `check:dist` and tests isolated bundles on a host
and in a Node.js container. The package-owned scripts remain available locally.
Dedicated lint and test workflows verify actual native report retention.
The outer `publish-ci-reports.yml` workflow handles publication.
See the [lint action](../../actions/lint/README.md) and
[test action](../../actions/test/README.md) for report generation, and the
[continuous integration workflow](../../.github/workflows/continuous-integration.md#report-publication)
for publication.
