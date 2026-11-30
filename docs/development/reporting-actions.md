# Maintaining reporting actions

The lint and test actions compose Common's public recorder through `uses:`.
Neither action imports another action's source. Their shared definition builder
lives in the private `packages/reporting` package. Each action declares that local
dependency and bundles it in its own distribution, without runtime installation.

After changing the library, reinstall dependencies and rebuild both actions:

```bash
npm ci --ignore-scripts --prefix packages/reporting
npm test --prefix packages/reporting
for action in lint test; do
  npm ci --ignore-scripts --prefix "actions/$action"
  npm test --prefix "actions/$action"
  npm run build --prefix "actions/$action"
done
```

Commit both distributions. The dedicated lint and test workflows verify
reproducibility, isolated distribution contracts, and actual native report
recording. The shared distribution automation follows trusted local dependencies
when updating bot pull requests; it cannot widen the writer's output allowlist.

Keep report policy in Common. This package only describes the checked project,
runtime, source mapping, requested native reports and completed shard merge.
See the [consumer guide](../usage/test-reports.md) for report generation.
