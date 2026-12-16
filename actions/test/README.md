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
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-nodejs)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-nodejs/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-nodejs/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-nodejs/actions/workflows/__main-ci.yml)

<!-- badges:end -->

<!--
// jscpd:ignore-start
-->
<!-- overview:start -->

## Overview

Run a native test preset or a project command and validate reports before publication.
Missing or malformed reports fail the action. Available diagnostics are retained
after failures; callers do not configure report filenames.

### Report publication

Producer jobs require `actions: read` and `contents: read`, with source checked out
and Git available, including in CI containers. Publish the artifacts once from the
outer workflow. See [continuous integration](../../.github/workflows/continuous-integration.md#report-publication)
for publication and the separate completion gate.

<!-- overview:end -->
<!-- usage:start -->

## Usage

```yaml
- uses: hoverkraft-tech/ci-github-nodejs/actions/test@8f4aec59f27feb40a346096045a35165589ac67f # 5.0.1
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

    # Test preset: `auto`, `vitest`, `jest` or `node:test`.
    # Auto prefers an existing test:ci script. Otherwise, it recognizes simple `node --test`,
    # `vitest run` and `jest` scripts, preserving arguments, file selection and configuration.
    # Without a test script, it selects exactly one declared Vitest or Jest dependency.
    # Ambiguous projects, hooks, shell orchestration and custom reporters require an explicit
    # choice. Failed tests never cause an engine switch. An explicit command requires auto.
    #
    # Vitest and Jest emit JSON containing test results and coverage.
    # Node emits JUnit and optional LCOV.
    #
    # Presets use installed tools and project configuration and add native reporters.
    # No extra CI script or reporter package is needed. Project configuration owns test
    # selection, coverage scope and thresholds.
    #
    # Default: `auto`
    engine: auto

    # An explicit `command` selects a package script and requires `engine: auto`.
    # Use it for setup hooks, multiple tools or project-specific orchestration. The
    # action preserves package-manager lifecycle behavior and does not inject
    # tool-specific reporting flags.
    #
    # Commands receive CI_REPORTS_DIR, a fresh directory for this execution. Write
    # required reports there; stale files in the project cannot satisfy the contract.
    # Missing or malformed reports fail even after a successful command. Available
    # diagnostics are retained after failures. `CI_TEST_COVERAGE` indicates whether to
    # instrument tests. Supported native outputs are discovered automatically, including
    # subdirectories, combined Vitest/Jest JSON and separate JUnit and LCOV reports.
    # Missing requested coverage fails validation; test results remain available.
    # No report filenames need declaring.
    #
    # Keep reporter configuration in the tool's existing configuration where possible.
    # For example, `command: test:integration` can run `vitest run --mode ci`.
    # In CI mode, configure these `test` options in `vitest.config`:
    #
    # - `reporters`: `["default", "json"]`.
    # - `outputFile.json`: `${process.env.CI_REPORTS_DIR}/results.json`.
    # - `coverage.enabled`: `process.env.CI_TEST_COVERAGE !== "false"`.
    # - `coverage.reporter`: `["text"]`.
    # - `coverage.reportsDirectory`: `${process.env.CI_REPORTS_DIR}/coverage`.
    # - `coverage.reportOnFailure`: `true`.
    #
    # Keep the project's coverage provider, inclusion rules and thresholds.
    #
    # The native JSON includes both assertions and the final coverage map. Commands for
    # other runners can emit separate JUnit and LCOV reports. Common validates and
    # converts these formats.
    command: ""

    # Collect and require coverage when true. Custom commands receive CI_TEST_COVERAGE
    # and must honor it when selecting instrumentation. Missing requested coverage fails
    # validation while available test results remain retained.
    #
    # Default: `true`
    coverage: "true"

    # JSON array of native preset or custom package-script arguments, without shell expansion.
    # For example, `["src/*.test.cjs"]` selects Node test files. The Node preset inserts
    # reporting flags before file arguments. npm receives its required `--` separator;
    # pnpm and Yarn receive arguments directly.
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
    # Downloads this run's matching payloads and validates the complete set before merging.
    # Partial reruns require a full workflow rerun.
    #
    # The action sets `CI_TEST_SHARD` during shard execution and `CI_TEST_MERGE=true`
    # during native merging. Vitest's merge lifecycle emits JSON before merging
    # coverage. Custom commands must enable a separate coverage reporter for that final
    # invocation; the Vitest preset configures it automatically.
    # For custom commands, set `coverage.reporter` to `["text", "lcovonly"]` when
    # `process.env.CI_TEST_MERGE === "true"`, otherwise `["text"]`.
    # Use the command input's coverage directory and failure-reporting settings.
    #
    # Merged test results and coverage are discovered independently. Keep reporter-specific
    # `outputFile.json` configuration, since the action adds `outputFile.blob` for shards.
    # Defer coverage thresholds during shard execution and enforce the original thresholds
    # during merging. The action checks the complete shard set and retains failed outcomes.
    merge-shards: ""

    # Optional JSON object mapping native report source path prefixes to repository-relative directories.
    path-mapping: ""

    # Source commit tested by a prebuilt container; must equal the checked-out revision.
    source-sha: ""

    # Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root.
    source-prefix: ""
```

<!-- usage:end -->
<!-- inputs:start -->

## Inputs

| **Input**               | **Description**                                                                                                                                                  | **Required** | **Default** |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| **`ignore-scripts`**    | Disable project and dependency lifecycle scripts during installation.                                                                                            | **false**    | `true`      |
|                         | Set false to allow installation hooks, subject to the package manager's script approval settings.                                                                |              |             |
|                         | Explicit commands are unaffected. Does not apply in container mode, which skips installation.                                                                    |              |             |
| **`working-directory`** | Working directory where test commands are executed.                                                                                                              | **false**    | `.`         |
|                         | Can be absolute or relative to the repository root.                                                                                                              |              |             |
| **`container`**         | Whether running in container mode (skips checkout and node setup)                                                                                                | **false**    | `false`     |
| **`engine`**            | Test preset: `auto`, `vitest`, `jest` or `node:test`.                                                                                                            | **false**    | `auto`      |
|                         | Auto prefers an existing test:ci script. Otherwise, it recognizes simple `node --test`,                                                                          |              |             |
|                         | `vitest run` and `jest` scripts, preserving arguments, file selection and configuration.                                                                         |              |             |
|                         | Without a test script, it selects exactly one declared Vitest or Jest dependency.                                                                                |              |             |
|                         | Ambiguous projects, hooks, shell orchestration and custom reporters require an explicit                                                                          |              |             |
|                         | choice. Failed tests never cause an engine switch. An explicit command requires auto.                                                                            |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Vitest and Jest emit JSON containing test results and coverage.                                                                                                  |              |             |
|                         | Node emits JUnit and optional LCOV.                                                                                                                              |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Presets use installed tools and project configuration and add native reporters.                                                                                  |              |             |
|                         | No extra CI script or reporter package is needed. Project configuration owns test                                                                                |              |             |
|                         | selection, coverage scope and thresholds.                                                                                                                        |              |             |
| **`command`**           | An explicit `command` selects a package script and requires `engine: auto`.                                                                                      | **false**    | -           |
|                         | Use it for setup hooks, multiple tools or project-specific orchestration. The                                                                                    |              |             |
|                         | action preserves package-manager lifecycle behavior and does not inject                                                                                          |              |             |
|                         | tool-specific reporting flags.                                                                                                                                   |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Commands receive CI_REPORTS_DIR, a fresh directory for this execution. Write                                                                                     |              |             |
|                         | required reports there; stale files in the project cannot satisfy the contract.                                                                                  |              |             |
|                         | Missing or malformed reports fail even after a successful command. Available                                                                                     |              |             |
|                         | diagnostics are retained after failures. `CI_TEST_COVERAGE` indicates whether to                                                                                 |              |             |
|                         | instrument tests. Supported native outputs are discovered automatically, including                                                                               |              |             |
|                         | subdirectories, combined Vitest/Jest JSON and separate JUnit and LCOV reports.                                                                                   |              |             |
|                         | Missing requested coverage fails validation; test results remain available.                                                                                      |              |             |
|                         | No report filenames need declaring.                                                                                                                              |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Keep reporter configuration in the tool's existing configuration where possible.                                                                                 |              |             |
|                         | For example, `command: test:integration` can run `vitest run --mode ci`.                                                                                         |              |             |
|                         | In CI mode, configure these `test` options in `vitest.config`:                                                                                                   |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | - `reporters`: `["default", "json"]`.                                                                                                                            |              |             |
|                         | - `outputFile.json`: `${process.env.CI_REPORTS_DIR}/results.json`.                                                                                               |              |             |
|                         | - `coverage.enabled`: `process.env.CI_TEST_COVERAGE !== "false"`.                                                                                                |              |             |
|                         | - `coverage.reporter`: `["text"]`.                                                                                                                               |              |             |
|                         | - `coverage.reportsDirectory`: `${process.env.CI_REPORTS_DIR}/coverage`.                                                                                         |              |             |
|                         | - `coverage.reportOnFailure`: `true`.                                                                                                                            |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Keep the project's coverage provider, inclusion rules and thresholds.                                                                                            |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | The native JSON includes both assertions and the final coverage map. Commands for                                                                                |              |             |
|                         | other runners can emit separate JUnit and LCOV reports. Common validates and                                                                                     |              |             |
|                         | converts these formats.                                                                                                                                          |              |             |
| **`coverage`**          | Collect and require coverage when true. Custom commands receive CI_TEST_COVERAGE                                                                                 | **false**    | `true`      |
|                         | and must honor it when selecting instrumentation. Missing requested coverage fails                                                                               |              |             |
|                         | validation while available test results remain retained.                                                                                                         |              |             |
| **`arguments`**         | JSON array of native preset or custom package-script arguments, without shell expansion.                                                                         | **false**    | `[]`        |
|                         | For example, `["src/*.test.cjs"]` selects Node test files. The Node preset inserts                                                                               |              |             |
|                         | reporting flags before file arguments. npm receives its required `--` separator;                                                                                 |              |             |
|                         | pnpm and Yarn receive arguments directly.                                                                                                                        |              |             |
| **`shard`**             | Optional Vitest shard as index/total, for example `1/2`. Requires shard-group.                                                                                   | **false**    | -           |
|                         | Adds native shard/blob arguments, sets CI_TEST_SHARD, and uploads a checked blob payload                                                                         |              |             |
|                         | after tests, including failures. Individual reporting is disabled for shards.                                                                                    |              |             |
|                         | Use reporter-specific `--outputFile.json` rather than scalar `--outputFile` in the package script.                                                               |              |             |
|                         | Keep coverage collection enabled; defer configured coverage thresholds to the merge                                                                              |              |             |
|                         | when CI_TEST_SHARD is nonempty. The workflow normally supplies these orchestration inputs.                                                                       |              |             |
| **`shard-group`**       | Unique artifact group for this project, workflow invocation, run and attempt.                                                                                    | **false**    | -           |
|                         | Use only letters, numbers, underscores and hyphens. Never reuse across attempts.                                                                                 |              |             |
|                         | All shards and their merge must use the same group and absolute project directory.                                                                               |              |             |
| **`merge-shards`**      | Optional expected Vitest shard count (2-256). Requires shard-group and excludes shard.                                                                           | **false**    | -           |
|                         | Downloads this run's matching payloads and validates the complete set before merging.                                                                            |              |             |
|                         | Partial reruns require a full workflow rerun.                                                                                                                    |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | The action sets `CI_TEST_SHARD` during shard execution and `CI_TEST_MERGE=true`                                                                                  |              |             |
|                         | during native merging. Vitest's merge lifecycle emits JSON before merging                                                                                        |              |             |
|                         | coverage. Custom commands must enable a separate coverage reporter for that final                                                                                |              |             |
|                         | invocation; the Vitest preset configures it automatically.                                                                                                       |              |             |
|                         | For custom commands, set `coverage.reporter` to `["text", "lcovonly"]` when                                                                                      |              |             |
|                         | `process.env.CI_TEST_MERGE === "true"`, otherwise `["text"]`.                                                                                                    |              |             |
|                         | Use the command input's coverage directory and failure-reporting settings.                                                                                       |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Merged test results and coverage are discovered independently. Keep reporter-specific                                                                            |              |             |
|                         | `outputFile.json` configuration, since the action adds `outputFile.blob` for shards.                                                                             |              |             |
|                         | Defer coverage thresholds during shard execution and enforce the original thresholds                                                                             |              |             |
|                         | during merging. The action checks the complete shard set and retains failed outcomes.                                                                            |              |             |
| **`path-mapping`**      | Optional JSON object mapping native report source path prefixes to repository-relative directories.                                                              | **false**    | -           |
| **`source-sha`**        | Source commit tested by a prebuilt container; must equal the checked-out revision.                                                                               | **false**    | -           |
| **`source-prefix`**     | Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root. | **false**    | -           |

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

## Contributing

Contributions are welcome! Please see the [contributing guidelines](https://github.com/hoverkraft-tech/ci-github-nodejs/blob/main/CONTRIBUTING.md) for more details.

<!-- contributing:end -->
<!-- security:start -->
<!-- security:end -->
<!-- license:start -->

## License

This project is licensed under the MIT License.

SPDX-License-Identifier: MIT

Copyright © 2026 hoverkraft

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->
<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!--
// jscpd:ignore-end
-->
