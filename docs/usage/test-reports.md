# Native test reports

The test action provides a fresh `CI_REPORTS_DIR` and sets `CI_TEST_COVERAGE`.
Write supported native reports during that invocation. The action discovers
them automatically, including files in subdirectories. Native Vitest or Jest
JSON can supply both detailed test outcomes and coverage. Missing
requested coverage fails validation; tests remain available for diagnosis.
The caller's `publish-ci-reports.yml` workflow publishes the collected artifacts once.

## Engine presets

The default `engine: auto` uses an existing `test:ci` or `lint:ci` script first.
Otherwise, it selects exactly one declared supported tool. Node's built-in runner
is recognized from an exact `test: node --test` script. Ambiguous projects fail
with a request to choose an engine; failed runs never switch engines. Automatic
selection also rejects project-specific main scripts or hooks instead of silently
replacing them. Choose an engine explicitly to use native execution, or a custom
command to retain the project's orchestration.

| Action | Presets          | Native reports                            |
| ------ | ---------------- | ----------------------------------------- |
| Test   | `vitest`, `jest` | JSON containing test results and coverage |
| Test   | `node:test`      | JUnit and optional LCOV                   |
| Lint   | `biome`          | SARIF                                     |
| Lint   | `eslint`         | ESLint JSON                               |

Presets use the project's installed tools and configuration. They select native
reporters and output directories, without adding CI scripts, reporter packages or
report filenames to the consumer workflow. Lint presets fail on warnings. Test
presets collect coverage only when requested. Project configuration continues to
own test selection, coverage scope and thresholds, and linter rules.

Call `continuous-integration.yml` with its defaults for automatic selection.
Select an engine explicitly when needed:

```yaml
with:
  test: '{"engine":"vitest"}'
  lint: '{"engine":"biome"}'
```

Both actions also accept `engine` directly. Native execution arguments are a JSON
array, for example `test: '{"engine":"node:test","arguments":["src/*.test.cjs"]}'`.
The Node preset inserts reporting flags before test file arguments. Presets run
the tool directly; use a custom package script when package-manager setup hooks,
multiple tools or other orchestration are required.

## Custom commands

An explicit `command` selects a package script and requires `engine: auto`.
The action does not rewrite it or inject tool-specific flags. It supplies
`CI_REPORTS_DIR` and `CI_TEST_COVERAGE`, then validates the generated reports.
For example, `test: '{"command":"test:integration"}'` keeps the project's
package-manager lifecycle behavior.

Keep reporter configuration in the tool's existing configuration where possible.
A custom Vitest script can be as short as `vitest run --mode ci`, with reporting
configured in `vitest.config`:

```js
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => ({
  test: {
    reporters: mode === "ci" ? ["default", "json"] : ["default"],
    outputFile: {
      json: `${process.env.CI_REPORTS_DIR || ".reports"}/results.json`,
    },
    coverage: {
      enabled: mode === "ci" && process.env.CI_TEST_COVERAGE !== "false",
      reporter: ["text"],
      reportsDirectory: `${process.env.CI_REPORTS_DIR || ".reports"}/coverage`,
      reportOnFailure: true,
      // Keep the project's provider, inclusion rules and thresholds here.
    },
  },
}));
```

The native JSON includes both assertions and the final coverage map. Commands for
other runners can emit separate JUnit and LCOV reports. Custom lint commands can
emit ESLint JSON, SARIF or Checkstyle. Common validates and converts these formats.

## Vitest shards

The action sets `CI_TEST_SHARD` during shard execution and `CI_TEST_MERGE=true`
during native merging. Vitest's merge lifecycle emits JSON before merging
coverage. Enable a separate coverage reporter for that final invocation:

```js
coverage: {
  enabled: process.env.CI_TEST_COVERAGE !== "false",
  reporter: process.env.CI_TEST_MERGE === "true"
    ? ["text", "lcovonly"]
    : ["text"],
  reportsDirectory: `${process.env.CI_REPORTS_DIR || ".reports"}/coverage`,
  reportOnFailure: true,
}
```

Merged test results and coverage are discovered independently.
Keep reporter-specific `outputFile.json` configuration, since the action adds
`outputFile.blob` for shards. Defer coverage thresholds during shard execution
and enforce the original thresholds during merging. The action checks the
complete shard set and retains failed shard outcomes.

## Report publication

Configure publication destinations and credentials on the outer
`publish-ci-reports.yml` call. Follow the
[common reporting guide](https://github.com/hoverkraft-tech/ci-github-common/blob/feat/native-github-coverage/.github/workflows/publish-ci-reports.md#consumer-workflow)
for the caller workflow, permissions and separate completion gate.
