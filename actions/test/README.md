<!-- header:start -->

# ![Icon](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJmZWF0aGVyIGZlYXRoZXItY2hlY2stc3F1YXJlIiBjb2xvcj0iYmx1ZSI+PHBvbHlsaW5lIHBvaW50cz0iOSAxMSAxMiAxNCAyMiA0Ij48L3BvbHlsaW5lPjxwYXRoIGQ9Ik0yMSAxMnY3YTIgMiAwIDAgMS0yIDJINWEyIDIgMCAwIDEtMi0yVjVhMiAyIDAgMCAxIDItMmgxMSI+PC9wYXRoPjwvc3ZnPg==) GitHub Action: Test

<div align="center">
  <img src="https://opengraph.githubassets.com/dd439f24a43a659779a2354d45d4908f35e39feb263e8b6bfd6009c9c69daaf5/hoverkraft-tech/ci-github-nodejs" width="60px" align="center" alt="Test" />
</div>

---

<!-- header:end -->
<!-- badges:start -->

[![Marketplace](https://img.shields.io/badge/Marketplace-test-blue?logo=github-actions)](https://github.com/marketplace/actions/test)
[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-nodejs)](https://github.com/hoverkraft-tech/ci-github-nodejs/releases)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)

<!-- badges:end -->

<!--
// jscpd:ignore-start
-->
<!-- overview:start -->

## Overview

Run project test commands and validate their native reports before publication.

Commands receive CI_REPORTS_DIR, a fresh directory for this execution. Write
required reports there; stale files in the project cannot satisfy the contract.
Missing or malformed reports fail even after a successful command. Available
diagnostics are retained after failures. Call common publish-ci-reports once after all checks.
Producer jobs require actions: read and contents: read, with source checked out and Git available (including in CI containers).
CI_TEST_COVERAGE indicates whether to instrument tests. By default, results.json
supplies both test results and coverage using native Vitest or Jest JSON. Set
test-results and test-coverage to separate paths for runners such as node:test.
See the [native test report guide](../../docs/usage/test-reports.md) for runner and shard configuration.

<!-- overview:end -->
<!-- usage:start -->

## Usage

```yaml
- uses: hoverkraft-tech/ci-github-nodejs/actions/test@64632ba90b771d20337b737d8b0ccee0cb7bae58 # 3.1.2
  with:
    # Disable project and dependency lifecycle scripts during installation.
    # Set false to allow installation hooks, subject to the package manager's script approval settings.
    # Explicit commands are unaffected. Does not apply in container mode, which skips installation.
    #
    # Default: `true`
    ignore-scripts: "true"

    # Working directory where test commands are executed.
    # Can be absolute or relative to the repository root.
    #
    # Default: `.`
    working-directory: .

    # Whether running in container mode (skips checkout and node setup)
    # Default: `false`
    container: "false"

    # Package script to run. Write native reports into CI_REPORTS_DIR and enable coverage when CI_TEST_COVERAGE is true. See the native test report guide for Vitest, Jest, node:test and sharding configuration.
    # Default: `test:ci`
    command: test:ci

    # Collect and require coverage. The project command must honor CI_TEST_COVERAGE when selecting instrumentation.
    # Default: `true`
    coverage: "true"

    # JSON array of arguments passed to the package script without shell expansion.
    # npm receives its required `--` separator; pnpm and Yarn receive arguments directly.
    #
    # Default: `[]`
    arguments: "[]"

    # Optional Vitest shard as index/total, for example `1/2`. Requires shard-group.
    # Adds native shard/blob arguments, sets CI_TEST_SHARD, and uploads a checked blob payload
    # after tests, including failures. Individual reporting is disabled for shards.
    # Use reporter-specific `--outputFile.json` rather than scalar `--outputFile` in the package script.
    # Keep coverage collection enabled; defer configured coverage thresholds to the merge
    # when CI_TEST_SHARD is nonempty. The workflow normally supplies these orchestration inputs.
    shard: ""

    # Unique artifact group for this project, workflow invocation, run and attempt.
    # Use only letters, numbers, underscores and hyphens. Never reuse across attempts.
    # All shards and their merge must use the same group and absolute project directory.
    shard-group: ""

    # Optional expected Vitest shard count (2-256). Requires shard-group and excludes shard.
    # Downloads this run's matching payloads, validates the complete set and adds --merge-reports.
    # The package script must enable final reporters and original coverage thresholds.
    # A failed shard remains fatal even if merging succeeds. Partial reruns require a full workflow rerun.
    merge-shards: ""

    # Optional JSON object mapping native report source path prefixes to repository-relative directories.
    path-mapping: ""

    # Source commit tested by a prebuilt container; must equal the checked-out revision.
    source-sha: ""

    # Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root.
    source-prefix: ""

    # Required native test report paths relative to CI_REPORTS_DIR, one per line. A combined JSON report can also supply coverage.
    # Default: `results.json`
    test-results: results.json

    # Required native coverage paths relative to CI_REPORTS_DIR when coverage is enabled, one per line. Defaults to test-results for combined JSON, or coverage/lcov.info when merging Vitest shards. Vitest shard merging emits coverage separately; enable lcovonly when CI_TEST_MERGE is true.
    test-coverage: ""
```

<!-- usage:end -->
<!-- inputs:start -->

## Inputs

| **Input**               | **Description**                                                                                                                                                                                                                                                                             | **Required** | **Default**    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | -------------- |
| **`ignore-scripts`**    | Disable project and dependency lifecycle scripts during installation.                                                                                                                                                                                                                       | **false**    | `true`         |
|                         | Set false to allow installation hooks, subject to the package manager's script approval settings.                                                                                                                                                                                           |              |                |
|                         | Explicit commands are unaffected. Does not apply in container mode, which skips installation.                                                                                                                                                                                               |              |                |
| **`working-directory`** | Working directory where test commands are executed.                                                                                                                                                                                                                                         | **false**    | `.`            |
|                         | Can be absolute or relative to the repository root.                                                                                                                                                                                                                                         |              |                |
| **`container`**         | Whether running in container mode (skips checkout and node setup)                                                                                                                                                                                                                           | **false**    | `false`        |
| **`command`**           | Package script to run. Write native reports into CI_REPORTS_DIR and enable coverage when CI_TEST_COVERAGE is true. See the native test report guide for Vitest, Jest, node:test and sharding configuration.                                                                                 | **false**    | `test:ci`      |
| **`coverage`**          | Collect and require coverage. The project command must honor CI_TEST_COVERAGE when selecting instrumentation.                                                                                                                                                                               | **false**    | `true`         |
| **`arguments`**         | JSON array of arguments passed to the package script without shell expansion.                                                                                                                                                                                                               | **false**    | `[]`           |
|                         | npm receives its required `--` separator; pnpm and Yarn receive arguments directly.                                                                                                                                                                                                         |              |                |
| **`shard`**             | Optional Vitest shard as index/total, for example `1/2`. Requires shard-group.                                                                                                                                                                                                              | **false**    | -              |
|                         | Adds native shard/blob arguments, sets CI_TEST_SHARD, and uploads a checked blob payload                                                                                                                                                                                                    |              |                |
|                         | after tests, including failures. Individual reporting is disabled for shards.                                                                                                                                                                                                               |              |                |
|                         | Use reporter-specific `--outputFile.json` rather than scalar `--outputFile` in the package script.                                                                                                                                                                                          |              |                |
|                         | Keep coverage collection enabled; defer configured coverage thresholds to the merge                                                                                                                                                                                                         |              |                |
|                         | when CI_TEST_SHARD is nonempty. The workflow normally supplies these orchestration inputs.                                                                                                                                                                                                  |              |                |
| **`shard-group`**       | Unique artifact group for this project, workflow invocation, run and attempt.                                                                                                                                                                                                               | **false**    | -              |
|                         | Use only letters, numbers, underscores and hyphens. Never reuse across attempts.                                                                                                                                                                                                            |              |                |
|                         | All shards and their merge must use the same group and absolute project directory.                                                                                                                                                                                                          |              |                |
| **`merge-shards`**      | Optional expected Vitest shard count (2-256). Requires shard-group and excludes shard.                                                                                                                                                                                                      | **false**    | -              |
|                         | Downloads this run's matching payloads, validates the complete set and adds --merge-reports.                                                                                                                                                                                                |              |                |
|                         | The package script must enable final reporters and original coverage thresholds.                                                                                                                                                                                                            |              |                |
|                         | A failed shard remains fatal even if merging succeeds. Partial reruns require a full workflow rerun.                                                                                                                                                                                        |              |                |
| **`path-mapping`**      | Optional JSON object mapping native report source path prefixes to repository-relative directories.                                                                                                                                                                                         | **false**    | -              |
| **`source-sha`**        | Source commit tested by a prebuilt container; must equal the checked-out revision.                                                                                                                                                                                                          | **false**    | -              |
| **`source-prefix`**     | Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root.                                                                                                                            | **false**    | -              |
| **`test-results`**      | Required native test report paths relative to CI_REPORTS_DIR, one per line. A combined JSON report can also supply coverage.                                                                                                                                                                | **false**    | `results.json` |
| **`test-coverage`**     | Required native coverage paths relative to CI_REPORTS_DIR when coverage is enabled, one per line. Defaults to test-results for combined JSON, or coverage/lcov.info when merging Vitest shards. Vitest shard merging emits coverage separately; enable lcovonly when CI_TEST_MERGE is true. | **false**    | -              |

<!-- inputs:end -->
<!-- secrets:start -->
<!-- secrets:end -->
<!-- outputs:start -->

## Outputs

| **Output**               | **Description**                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| **`report-artifact-id`** | Native report bundle, including available diagnostics after failures.                     |
| **`shard-artifact-id`**  | Blob and manifest artifact ID for an executing shard, including failed tests with a blob. |

<!-- outputs:end -->
<!-- examples:start -->
<!-- examples:end -->

<!--
// jscpd:ignore-end
-->

<!--
// jscpd:ignore-start
-->

<!-- contributing:start -->
<!-- contributing:end -->
<!-- security:start -->
<!-- security:end -->
<!-- license:start -->
<!-- license:end -->
<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!--
// jscpd:ignore-end
-->
