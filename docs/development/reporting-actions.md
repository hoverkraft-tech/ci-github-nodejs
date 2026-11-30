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

Commit the updated distribution. Dedicated lint and test workflows verify
reproducibility, isolated distribution contracts and actual native report
retention. The outer `publish-ci-reports.yml` workflow handles publication.
See the [consumer guide](../usage/test-reports.md) for report generation.
