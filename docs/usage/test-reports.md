# Native test reports

The test action provides a fresh `CI_REPORTS_DIR` and sets `CI_TEST_COVERAGE`.
Write supported native reports during that invocation. The action discovers
them automatically, including files in subdirectories. Native Vitest or Jest
JSON can supply both detailed test outcomes and coverage. Missing
requested coverage fails validation; tests remain available for diagnosis.
The caller's `publish-ci-reports.yml` workflow publishes the collected artifacts once.

## Vitest

Use the built-in JSON reporter and the coverage provider already configured by
the project. For example, a `test:ci` package script can run:

```sh
vitest run --reporter=default --reporter=json \
  --outputFile.json="${CI_REPORTS_DIR:-.reports}/results.json" \
  --coverage.enabled="${CI_TEST_COVERAGE:-true}" \
  --coverage.reporter=text --coverage.reportOnFailure=true
```

The JSON contains assertion results and the final Istanbul coverage map.
Keep coverage inclusion, exclusions and thresholds in the project's Vitest
configuration. Other runtimes run with `CI_TEST_COVERAGE=false` while retaining
their detailed tests in the same JSON format.

## Jest

Use Jest's built-in JSON output. No extra test reporter package is required:

```sh
jest --json --outputFile="${CI_REPORTS_DIR:-.reports}/results.json" \
  --coverage="${CI_TEST_COVERAGE:-true}" --coverageReporters=text
```

The test action validates the assertions and final coverage map independently
and retains the native file once. Coverage publication generates only the
destination's required representation.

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

## Other runners

Keep separate native reports when the runner needs them. For `node:test`, a
`test:ci` script can emit JUnit and LCOV:

```sh
node $(test "${CI_TEST_COVERAGE:-true}" = true && printf %s --experimental-test-coverage) \
  --test --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=junit --test-reporter-destination="$CI_REPORTS_DIR/junit.xml" \
  --test-reporter=lcov --test-reporter-destination="$CI_REPORTS_DIR/lcov.info"
```

Keep calling `continuous-integration.yml` with its default `test:ci` command.
No filename settings are required. Coverage can be disabled without removing
detailed test results. Missing required report kinds and malformed reports fail
the action; other valid results remain available for diagnosis.

## Lint commands

The lint action discovers supported diagnostics in its fresh `CI_REPORTS_DIR`.
For example, `lint:ci` can emit ESLint JSON, SARIF or Checkstyle. Configure the
native reporter in the command, without repeating its output path in the
workflow. Common owns validation and conversion for all these formats.

## Report publication

Configure publication destinations and credentials on the outer
`publish-ci-reports.yml` call. Follow the
[common reporting guide](https://github.com/hoverkraft-tech/ci-github-common/blob/44d42ca06b9f722d8ab79af4f588f30ad1e16bc5/docs/usage/ci-reports.md#consumer-workflow)
for the caller workflow, permissions and separate completion gate.
