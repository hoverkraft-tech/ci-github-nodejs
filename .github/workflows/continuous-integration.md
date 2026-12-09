<!-- header:start -->

# GitHub Reusable Workflow: Node.js Continuous Integration

<div align="center">
  <img src="https://opengraph.githubassets.com/f86f31978df7be794acaa15f706c9262251de152735c1be87055a4436cc1083e/hoverkraft-tech/ci-github-nodejs" width="60px" align="center" alt="Node.js Continuous Integration" />
</div>

---

<!-- header:end -->

<!-- badges:start -->

[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-nodejs)](https://github.com/hoverkraft-tech/ci-github-nodejs/releases)
[![License](https://img.shields.io/github/license/hoverkraft-tech/ci-github-nodejs)](http://choosealicense.com/licenses/mit/)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/hoverkraft-tech/ci-github-nodejs/blob/main/CONTRIBUTING.md)
![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)

<!-- badges:end -->

<!--
// jscpd:ignore-start
-->

<!-- overview:start -->

## Overview

Workflow to run Node.js checks, builds and package validation.

### Report publication

Producer calls require `actions: read` and `contents: read`. Lint and test actions
upload validated artifacts; the caller publishes them once with Common's
`publish-ci-reports.yml` after all checks. Configure publication destinations,
write permissions and provider credentials only on that outer call.
Follow the [common reporting guide](https://github.com/hoverkraft-tech/ci-github-common/blob/6.0.0/.github/workflows/publish-ci-reports.md#consumer-workflow)
for the caller workflow, permissions and separate completion gate.

### Permissions

- **`actions`**: `read`
- **`contents`**: `read`
- **`packages`**: `read`
- **`security-events`**: `write`

<!-- overview:end -->

<!-- usage:start -->

## Usage

````yaml
name: Node.js Continuous Integration
on:
  push:
    branches:
      - main
permissions: {}
jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-nodejs/.github/workflows/continuous-integration.yml@95420be2b4dc2e832b3e754d8b3779309a4259b2 # 4.0.0
    permissions:
      actions: read
      contents: read
      packages: read
      security-events: write
    secrets:
      # Secrets to be used during the build step.
      # Must be a multi-line env formatted string.
      # Example:
      # ```txt
      # SECRET_EXAMPLE=$\{{ secrets.SECRET_EXAMPLE }}
      # ```
      build-secrets: ""

      # Password for container registry authentication, if required.
      # Used when the container image is hosted in a private registry.
      # See https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/run-jobs-in-a-container#defining-credentials-for-a-container-registry.
      container-password: ""

      # GitHub token to use for authentication.
      # Defaults to `GITHUB_TOKEN` if not provided.
      github-token: ""
    with:
      # Disable project and dependency lifecycle scripts during installation in build, lint and test jobs.
      # Set false to allow installation hooks, subject to the package manager's script approval settings.
      # Explicit commands are unaffected. Does not apply in container mode, which skips installation.
      #
      # Default: `true`
      ignore-scripts: true

      # JSON array of runner(s) to use.
      # See https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job.
      #
      # Default: `["ubuntu-latest"]`
      runs-on: '["ubuntu-latest"]'

      # Defaults to auto: run the build script when declared. Explicit commands remain required.
      # Packages with a tracked dist/index.js upload successful builds before verifying committed
      # dist/ and testing the bundle in isolation. No action manifest is required. Distribution
      # tests load ACTION_ENTRYPOINT; test:distribution can select a dedicated suite.
      # Configure Common's [trusted writer](https://github.com/hoverkraft-tech/ci-github-common/blob/main/.github/workflows/action-distributions.md)
      # to commit output for allowed dependency PRs; no separate rebuild workflow is needed.
      # Build parameters. Accepts newline-separated commands, a JSON array, or a JSON object.
      # An empty or whitespace-only string skips the build job; tests and optional packaging can run without it.
      # For string, provide a list of commands to run during the build step, one per line.
      # For JSON object, provide the following properties:
      #
      # - `commands`: Array of commands to run during the build step.
      # - `env`: Object of environment variables to set during the build step.
      # - `artifact`: String or array of strings specifying paths to artifacts to upload after the build
      #
      # Example:
      # ```json
      # {
      # "commands": [
      # "build",
      # "generate-artifacts"
      # ],
      # "env": {
      # "CUSTOM_ENV_VAR": "value"
      # },
      # "artifact": [
      # "dist/",
      # "packages/package-a/build/"
      # ]
      # }
      # ```
      #
      # Default: `auto`
      build: auto

      # Create and validate public npm packages from the checked-out source and build output.
      # Pass "false" (the default) to disable, "true" for automatic package discovery and default checks,
      # or a JSON object to enable packaging with specific options. Quote booleans because this input has type string.
      #
      # - `directories`: Optional array of public package directories relative to working-directory. Omit to discover workspaces or the standalone root package. Private packages are excluded.
      # - `tests`: Optional shell commands after default manifest and entry-point checks. Runs in an isolated npm consumer with lifecycle scripts disabled and installed binaries on PATH.
      # - `test-project`: Optional consumer fixture directory relative to working-directory. Its dependencies and scripts are copied without node_modules or Git metadata. Requires `tests`.
      #
      # PACKAGE_INSTALL_PATH, PACKAGE_TARBALL_PATH, PACKAGE_NAME and PACKAGE_VERSION identify the tested package.
      # All workspace tarballs are created before consumer tests. Declared workspace dependencies are installed
      # from these local tarballs, so unpublished versions can be validated together.
      # The consumer is cleaned up on success or failure. Commands must not modify tarballs.
      # Requires non-container CI with the default Ubuntu artifact layout.
      # Unknown options and invalid field types are rejected before build or packaging.
      #
      # Example: `{"tests":"my-cli --help"}`
      #
      # Default: `false`
      package: "false"

      # Optional flag to enable check steps.
      # Default: `true`
      checks: true

      # Lint options as JSON: engines (`biome`, `eslint`, `astro`), command and arguments.
      # Auto skips packages without lint scripts or tools. True requires lint; empty disables it.
      # Auto prefers lint:ci, then a recognized lint script, otherwise one unambiguous
      # declared engine. Explicit presets can accompany a custom command.
      # Arguments require exactly one check.
      #
      # Example: `{"engines":["biome","astro"],"command":"humanize:check"}`.
      # Presets configure native reports. Custom scripts write supported diagnostics into their
      # CI_REPORTS_DIR; missing or malformed reports fail the producer. Available reports are
      # retained after failures, without configuring report filenames or artifact lists.
      # See the [lint action inputs](../../actions/lint/README.md#inputs) for engine behavior.
      #
      # Default: `auto`
      lint: auto

      # CodeQL analysis language, or a JSON object with `languages` and optional `config-file`.
      # Set to an empty string to disable CodeQL.
      # In JSON form, `languages` must be a nonempty string and `config-file` must be a string.
      # Omitting or leaving `config-file` empty keeps CodeQL's default configuration behavior.
      # Unknown JSON properties and invalid field types fail before CodeQL initialization.
      # Local configuration paths are relative to the caller repository root, not `working-directory`.
      # See https://github.com/github/codeql-action.
      #
      # Example:
      # ```json
      # {
      # "languages": "javascript-typescript",
      # "config-file": ".github/codeql/config.yml"
      # }
      # ```
      #
      # Default: `typescript`
      code-ql: typescript

      # Enable dependency review scan.
      # Works with public repositories and private repositories with a GitHub Advanced Security license.
      # See https://github.com/actions/dependency-review-action.
      #
      # Default: `true`
      dependency-review: true

      # Test options as JSON: engine (`auto`, `vitest`, `jest`, `node:test`), command, arguments,
      # coverage (default true), shards and merge-command.
      # Auto skips packages without tests or tools. True requires tests; empty disables them.
      # Auto prefers test:ci, otherwise preserves supported test-script arguments and file selection.
      # Presets use installed tools and project configuration and add native reporters.
      #
      # Examples: `{"engine":"vitest"}` or `{"command":"test:integration"}` for custom orchestration.
      # Custom scripts write supported native outputs into CI_REPORTS_DIR and honor CI_TEST_COVERAGE.
      # Reports are discovered and validated automatically, including after failures. Callers do
      # not configure report filenames or artifact lists. Containers also require source-sha and
      # source-prefix identifying the tested source.
      # See the [test action inputs](../../actions/test/README.md#inputs) for presets, custom
      # reporter configuration and Vitest shards.
      #
      # Default: `auto`
      test: auto

      # Directory containing the project's package.json. Defaults to the repository root.
      # Use a caller matrix to run independent packages through this same workflow.
      # Build, lint and test default to auto; explicit commands remain required.
      # Packages with tracked dist/index.js also validate their committed distribution when building.
      #
      # Default: `.`
      working-directory: .

      # Container configuration to run CI steps in.
      # Accepts either a string (container image name) or a JSON object with container options.
      #
      # String format (simple):
      #
      # ```yml
      # container: "node:18"
      # ```
      #
      # JSON object format (advanced):
      #
      # ```json
      # {
      # "image": "node:18",
      # "env": {
      # "NODE_ENV": "production"
      # },
      # "options": "--cpus 2",
      # "ports": [8080, 3000],
      # "volumes": ["/tmp:/tmp", "/cache:/cache"],
      # "credentials": {
      # "username": "myusername"
      # },
      # "pathMapping": {
      # "/app": "./relative/path/to/app"
      # }
      # }
      # ```
      #
      # Supported properties:
      #
      # - `image` (required)
      # - `env` (object)
      # - `options` (string)
      # - `ports` (array)
      # - `volumes` (array)
      # - `credentials` (object with `username`).
      # - `pathMapping` (object) path mapping from container paths to repository paths. Defaults is working directory is mapped with repository root.
      #
      # See https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/run-jobs-in-a-container.
      #
      # When specified, steps will execute inside this container instead of checking out code.
      # The container should have the project code, dependencies and Git pre-installed.
      # CI checks out source separately to verify reports. Set test.source-sha and
      # test.source-prefix to identify the tested revision and repository directory.
      container: ""
````

<!-- usage:end -->

<!-- markdownlint-disable MD013 -->

<!-- inputs:start -->

## Inputs

### Workflow Call Inputs

| **Input**               | **Description**                                                                                                                                                                                                                                                                                                                                                                                     | **Required** | **Type**    | **Default**         |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- | ------------------- |
| **`ignore-scripts`**    | Disable project and dependency lifecycle scripts during installation in build, lint and test jobs.                                                                                                                                                                                                                                                                                                  | **false**    | **boolean** | `true`              |
|                         | Set false to allow installation hooks, subject to the package manager's script approval settings.                                                                                                                                                                                                                                                                                                   |              |             |                     |
|                         | Explicit commands are unaffected. Does not apply in container mode, which skips installation.                                                                                                                                                                                                                                                                                                       |              |             |                     |
| **`runs-on`**           | JSON array of runner(s) to use.                                                                                                                                                                                                                                                                                                                                                                     | **false**    | **string**  | `["ubuntu-latest"]` |
|                         | See <https://docs.github.com/en/actions/using-jobs/choosing-the-runner-for-a-job>.                                                                                                                                                                                                                                                                                                                  |              |             |                     |
| **`build`**             | Defaults to auto: run the build script when declared. Explicit commands remain required.                                                                                                                                                                                                                                                                                                            | **false**    | **string**  | `auto`              |
|                         | Packages with a tracked dist/index.js upload successful builds before verifying committed                                                                                                                                                                                                                                                                                                           |              |             |                     |
|                         | dist/ and testing the bundle in isolation. No action manifest is required. Distribution                                                                                                                                                                                                                                                                                                             |              |             |                     |
|                         | tests load ACTION_ENTRYPOINT; test:distribution can select a dedicated suite.                                                                                                                                                                                                                                                                                                                       |              |             |                     |
|                         | Configure Common's [trusted writer](https://github.com/hoverkraft-tech/ci-github-common/blob/main/.github/workflows/action-distributions.md)                                                                                                                                                                                                                                                        |              |             |                     |
|                         | to commit output for allowed dependency PRs; no separate rebuild workflow is needed.                                                                                                                                                                                                                                                                                                                |              |             |                     |
|                         | Build parameters. Accepts newline-separated commands, a JSON array, or a JSON object.                                                                                                                                                                                                                                                                                                               |              |             |                     |
|                         | An empty or whitespace-only string skips the build job; tests and optional packaging can run without it.                                                                                                                                                                                                                                                                                            |              |             |                     |
|                         | For string, provide a list of commands to run during the build step, one per line.                                                                                                                                                                                                                                                                                                                  |              |             |                     |
|                         | For JSON object, provide the following properties:                                                                                                                                                                                                                                                                                                                                                  |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | - `commands`: Array of commands to run during the build step.                                                                                                                                                                                                                                                                                                                                       |              |             |                     |
|                         | - `env`: Object of environment variables to set during the build step.                                                                                                                                                                                                                                                                                                                              |              |             |                     |
|                         | - `artifact`: String or array of strings specifying paths to artifacts to upload after the build                                                                                                                                                                                                                                                                                                    |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | Example:                                                                                                                                                                                                                                                                                                                                                                                            |              |             |                     |
|                         | <!-- textlint-disable --><pre lang="json">{&#13; "commands": [&#13; "build",&#13; "generate-artifacts"&#13; ],&#13; "env": {&#13; "CUSTOM_ENV_VAR": "value"&#13; },&#13; "artifact": [&#13; "dist/",&#13; "packages/package-a/build/"&#13; ]&#13;}</pre><!-- textlint-enable -->                                                                                                                    |              |             |                     |
| **`package`**           | Create and validate public npm packages from the checked-out source and build output.                                                                                                                                                                                                                                                                                                               | **false**    | **string**  | `false`             |
|                         | Pass "false" (the default) to disable, "true" for automatic package discovery and default checks,                                                                                                                                                                                                                                                                                                   |              |             |                     |
|                         | or a JSON object to enable packaging with specific options. Quote booleans because this input has type string.                                                                                                                                                                                                                                                                                      |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | - `directories`: Optional array of public package directories relative to working-directory. Omit to discover workspaces or the standalone root package. Private packages are excluded.                                                                                                                                                                                                             |              |             |                     |
|                         | - `tests`: Optional shell commands after default manifest and entry-point checks. Runs in an isolated npm consumer with lifecycle scripts disabled and installed binaries on PATH.                                                                                                                                                                                                                  |              |             |                     |
|                         | - `test-project`: Optional consumer fixture directory relative to working-directory. Its dependencies and scripts are copied without node_modules or Git metadata. Requires `tests`.                                                                                                                                                                                                                |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | PACKAGE_INSTALL_PATH, PACKAGE_TARBALL_PATH, PACKAGE_NAME and PACKAGE_VERSION identify the tested package.                                                                                                                                                                                                                                                                                           |              |             |                     |
|                         | All workspace tarballs are created before consumer tests. Declared workspace dependencies are installed                                                                                                                                                                                                                                                                                             |              |             |                     |
|                         | from these local tarballs, so unpublished versions can be validated together.                                                                                                                                                                                                                                                                                                                       |              |             |                     |
|                         | The consumer is cleaned up on success or failure. Commands must not modify tarballs.                                                                                                                                                                                                                                                                                                                |              |             |                     |
|                         | Requires non-container CI with the default Ubuntu artifact layout.                                                                                                                                                                                                                                                                                                                                  |              |             |                     |
|                         | Unknown options and invalid field types are rejected before build or packaging.                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | Example: `{"tests":"my-cli --help"}`                                                                                                                                                                                                                                                                                                                                                                |              |             |                     |
| **`checks`**            | Optional flag to enable check steps.                                                                                                                                                                                                                                                                                                                                                                | **false**    | **boolean** | `true`              |
| **`lint`**              | Lint options as JSON: engines (`biome`, `eslint`, `astro`), command and arguments.                                                                                                                                                                                                                                                                                                                  | **false**    | **string**  | `auto`              |
|                         | Auto skips packages without lint scripts or tools. True requires lint; empty disables it.                                                                                                                                                                                                                                                                                                           |              |             |                     |
|                         | Auto prefers lint:ci, then a recognized lint script, otherwise one unambiguous                                                                                                                                                                                                                                                                                                                      |              |             |                     |
|                         | declared engine. Explicit presets can accompany a custom command.                                                                                                                                                                                                                                                                                                                                   |              |             |                     |
|                         | Arguments require exactly one check.                                                                                                                                                                                                                                                                                                                                                                |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | Example: `{"engines":["biome","astro"],"command":"humanize:check"}`.                                                                                                                                                                                                                                                                                                                                |              |             |                     |
|                         | Presets configure native reports. Custom scripts write supported diagnostics into their                                                                                                                                                                                                                                                                                                             |              |             |                     |
|                         | CI_REPORTS_DIR; missing or malformed reports fail the producer. Available reports are                                                                                                                                                                                                                                                                                                               |              |             |                     |
|                         | retained after failures, without configuring report filenames or artifact lists.                                                                                                                                                                                                                                                                                                                    |              |             |                     |
|                         | See the [lint action inputs](../../actions/lint/README.md#inputs) for engine behavior.                                                                                                                                                                                                                                                                                                              |              |             |                     |
| **`code-ql`**           | CodeQL analysis language, or a JSON object with `languages` and optional `config-file`.                                                                                                                                                                                                                                                                                                             | **false**    | **string**  | `typescript`        |
|                         | Set to an empty string to disable CodeQL.                                                                                                                                                                                                                                                                                                                                                           |              |             |                     |
|                         | In JSON form, `languages` must be a nonempty string and `config-file` must be a string.                                                                                                                                                                                                                                                                                                             |              |             |                     |
|                         | Omitting or leaving `config-file` empty keeps CodeQL's default configuration behavior.                                                                                                                                                                                                                                                                                                              |              |             |                     |
|                         | Unknown JSON properties and invalid field types fail before CodeQL initialization.                                                                                                                                                                                                                                                                                                                  |              |             |                     |
|                         | Local configuration paths are relative to the caller repository root, not `working-directory`.                                                                                                                                                                                                                                                                                                      |              |             |                     |
|                         | See <https://github.com/github/codeql-action>.                                                                                                                                                                                                                                                                                                                                                      |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | Example:                                                                                                                                                                                                                                                                                                                                                                                            |              |             |                     |
|                         | <!-- textlint-disable --><pre lang="json">{&#13; "languages": "javascript-typescript",&#13; "config-file": ".github/codeql/config.yml"&#13;}</pre><!-- textlint-enable -->                                                                                                                                                                                                                          |              |             |                     |
| **`dependency-review`** | Enable dependency review scan.                                                                                                                                                                                                                                                                                                                                                                      | **false**    | **boolean** | `true`              |
|                         | Works with public repositories and private repositories with a GitHub Advanced Security license.                                                                                                                                                                                                                                                                                                    |              |             |                     |
|                         | See <https://github.com/actions/dependency-review-action>.                                                                                                                                                                                                                                                                                                                                          |              |             |                     |
| **`test`**              | Test options as JSON: engine (`auto`, `vitest`, `jest`, `node:test`), command, arguments,                                                                                                                                                                                                                                                                                                           | **false**    | **string**  | `auto`              |
|                         | coverage (default true), shards and merge-command.                                                                                                                                                                                                                                                                                                                                                  |              |             |                     |
|                         | Auto skips packages without tests or tools. True requires tests; empty disables them.                                                                                                                                                                                                                                                                                                               |              |             |                     |
|                         | Auto prefers test:ci, otherwise preserves supported test-script arguments and file selection.                                                                                                                                                                                                                                                                                                       |              |             |                     |
|                         | Presets use installed tools and project configuration and add native reporters.                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | Examples: `{"engine":"vitest"}` or `{"command":"test:integration"}` for custom orchestration.                                                                                                                                                                                                                                                                                                       |              |             |                     |
|                         | Custom scripts write supported native outputs into CI_REPORTS_DIR and honor CI_TEST_COVERAGE.                                                                                                                                                                                                                                                                                                       |              |             |                     |
|                         | Reports are discovered and validated automatically, including after failures. Callers do                                                                                                                                                                                                                                                                                                            |              |             |                     |
|                         | not configure report filenames or artifact lists. Containers also require source-sha and                                                                                                                                                                                                                                                                                                            |              |             |                     |
|                         | source-prefix identifying the tested source.                                                                                                                                                                                                                                                                                                                                                        |              |             |                     |
|                         | See the [test action inputs](../../actions/test/README.md#inputs) for presets, custom                                                                                                                                                                                                                                                                                                               |              |             |                     |
|                         | reporter configuration and Vitest shards.                                                                                                                                                                                                                                                                                                                                                           |              |             |                     |
| **`working-directory`** | Directory containing the project's package.json. Defaults to the repository root.                                                                                                                                                                                                                                                                                                                   | **false**    | **string**  | `.`                 |
|                         | Use a caller matrix to run independent packages through this same workflow.                                                                                                                                                                                                                                                                                                                         |              |             |                     |
|                         | Build, lint and test default to auto; explicit commands remain required.                                                                                                                                                                                                                                                                                                                            |              |             |                     |
|                         | Packages with tracked dist/index.js also validate their committed distribution when building.                                                                                                                                                                                                                                                                                                       |              |             |                     |
| **`container`**         | Container configuration to run CI steps in.                                                                                                                                                                                                                                                                                                                                                         | **false**    | **string**  | -                   |
|                         | Accepts either a string (container image name) or a JSON object with container options.                                                                                                                                                                                                                                                                                                             |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | String format (simple):                                                                                                                                                                                                                                                                                                                                                                             |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | <!-- textlint-disable --><pre lang="yml">container: "node:18"</pre><!-- textlint-enable -->                                                                                                                                                                                                                                                                                                         |              |             |                     |
|                         | JSON object format (advanced):                                                                                                                                                                                                                                                                                                                                                                      |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | <!-- textlint-disable --><pre lang="json">{&#13; "image": "node:18",&#13; "env": {&#13; "NODE_ENV": "production"&#13; },&#13; "options": "--cpus 2",&#13; "ports": [8080, 3000],&#13; "volumes": ["/tmp:/tmp", "/cache:/cache"],&#13; "credentials": {&#13; "username": "myusername"&#13; },&#13; "pathMapping": {&#13; "/app": "./relative/path/to/app"&#13; }&#13;}</pre><!-- textlint-enable --> |              |             |                     |
|                         | Supported properties:                                                                                                                                                                                                                                                                                                                                                                               |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | - `image` (required)                                                                                                                                                                                                                                                                                                                                                                                |              |             |                     |
|                         | - `env` (object)                                                                                                                                                                                                                                                                                                                                                                                    |              |             |                     |
|                         | - `options` (string)                                                                                                                                                                                                                                                                                                                                                                                |              |             |                     |
|                         | - `ports` (array)                                                                                                                                                                                                                                                                                                                                                                                   |              |             |                     |
|                         | - `volumes` (array)                                                                                                                                                                                                                                                                                                                                                                                 |              |             |                     |
|                         | - `credentials` (object with `username`).                                                                                                                                                                                                                                                                                                                                                           |              |             |                     |
|                         | - `pathMapping` (object) path mapping from container paths to repository paths. Defaults is working directory is mapped with repository root.                                                                                                                                                                                                                                                       |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | See <https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/run-jobs-in-a-container>.                                                                                                                                                                                                                                                                                |              |             |                     |
|                         |                                                                                                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | When specified, steps will execute inside this container instead of checking out code.                                                                                                                                                                                                                                                                                                              |              |             |                     |
|                         | The container should have the project code, dependencies and Git pre-installed.                                                                                                                                                                                                                                                                                                                     |              |             |                     |
|                         | CI checks out source separately to verify reports. Set test.source-sha and                                                                                                                                                                                                                                                                                                                          |              |             |                     |
|                         | test.source-prefix to identify the tested revision and repository directory.                                                                                                                                                                                                                                                                                                                        |              |             |                     |

<!-- inputs:end -->

<!-- markdownlint-enable MD013 -->

### Container Configuration

The `container` input accepts either:

**Simple string format** (image name only):

```yaml
container: "node:18"
```

**Advanced JSON format** (with container options):

```yaml
container: |
  {
    "image": "node:18",
    "env": {
      "NODE_ENV": "production"
    },
    "options": "--cpus 2",
    "ports": [8080, 3000],
    "volumes": ["/tmp:/tmp", "/cache:/cache"],
    "credentials": {
      "username": "myusername"
    }
  }
```

**Supported properties:**

- `image` (string, required) - Container image name
- `env` (object) - Environment variables
- `options` (string) - Additional Docker options
- `ports` (array) - Port mappings
- `volumes` (array) - Volume mounts
- `credentials` (object) - Registry credentials with `username` property

#### Container Registry Credentials

For private container images, specify the username in the container input's `credentials.username` property and pass the password via the `container-password` secret:

```yaml
jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-nodejs/.github/workflows/continuous-integration.yml@81a4bca8445b7b273455ff26a9a5c3c31c86b2a1 # 0.25.0
    secrets:
      container-password: ${{ secrets.REGISTRY_PASSWORD }}
    with:
      container: |
        {
          "image": "ghcr.io/myorg/my-private-image:latest",
          "credentials": {
            "username": "myusername"
          }
        }
```

See [GitHub's container specification](https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/run-jobs-in-a-container) for more details.

When specified, steps will execute inside this container instead of checking out code. The container should have the project code and dependencies pre-installed.

<!-- secrets:start -->

## Secrets

| **Secret**               | **Description**                                                                                                                                                    | **Required** |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| **`build-secrets`**      | Secrets to be used during the build step.                                                                                                                          | **false**    |
|                          | Must be a multi-line env formatted string.                                                                                                                         |              |
|                          | Example:                                                                                                                                                           |              |
|                          | <!-- textlint-disable --><pre lang="txt">SECRET_EXAMPLE=$\{{ secrets.SECRET_EXAMPLE }}</pre><!-- textlint-enable -->                                               |              |
| **`container-password`** | Password for container registry authentication, if required.                                                                                                       | **false**    |
|                          | Used when the container image is hosted in a private registry.                                                                                                     |              |
|                          | See <https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/run-jobs-in-a-container#defining-credentials-for-a-container-registry>. |              |
| **`github-token`**       | GitHub token to use for authentication.                                                                                                                            | **false**    |
|                          | Defaults to `GITHUB_TOKEN` if not provided.                                                                                                                        |              |

<!-- secrets:end -->

<!-- outputs:start -->

## Outputs

| **Output**                        | **Description**                                                                                                                                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **`package-tarball-artifact-id`** | Artifact ID of the package validated by the packaging job. Available when package is enabled and validation succeeds.                          |
| **`package-tarball-artifacts`**   | JSON object mapping package directories to validated tarball artifact IDs when packaging is enabled. Require successful CI before publication. |
| **`build-artifact-id`**           | ID of the build artifact) uploaded during the build step.                                                                                      |

<!-- outputs:end -->

<!-- examples:start -->

## Examples

### Continuous Integration, build and publish

```yaml
name: Continuous Integration - Build and Publish

name: Nodejs Continuous Integration

on:
  push:
    branches: [main]

jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-nodejs/.github/workflows/continuous-integration.yml@95420be2b4dc2e832b3e754d8b3779309a4259b2 # 4.0.0
    permissions:
      id-token: write
      security-events: write
      contents: read
    with:
      build: |
        {
          "commands": ["build"],
          "artifact": "dist"
        }

  publish:
    needs: continuous-integration
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1

      - name: Setup NodeJS
        uses: hoverkraft-tech/ci-github-nodejs/actions/setup-node@81a4bca8445b7b273455ff26a9a5c3c31c86b2a1 # 0.25.0

      - name: Download build artifact
        uses: actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333 # v8.0.2
        with:
          artifact-ids: ${{ needs.continuous-integration.outputs.build-artifact-id }}
          path: /

      - name: Publish
        run: |
          npm publish dist
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### Continuous Integration in a Docker container

This example runs CI checks inside a pre-built Docker container that contains the project code and dependencies. This ensures the same environment that will be deployed to production is tested.

```yaml
name: Continuous Integration - Container Mode

on:
  push:
    branches: [main]

jobs:
  # Build the Docker image with project code and dependencies
  build-image:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1

      - name: Build Docker image
        run: |
          docker build -t my-app:${{ github.sha }} .

      - name: Push to registry
        run: |
          docker tag my-app:${{ github.sha }} ghcr.io/${{ github.repository }}:${{ github.sha }}
          docker push ghcr.io/${{ github.repository }}:${{ github.sha }}

  # Run CI checks inside the Docker container
  continuous-integration:
    needs: build-image
    uses: hoverkraft-tech/ci-github-nodejs/.github/workflows/continuous-integration.yml@95420be2b4dc2e832b3e754d8b3779309a4259b2 # 4.0.0
    permissions:
      id-token: write
      security-events: write
      contents: read
    with:
      container: ghcr.io/${{ github.repository }}:${{ github.sha }}
      # Specify which build/test commands to run (they should exist in package.json)
      build: "" # Skip build as it was done in the Docker image
```

### Continuous Integration with custom container path mapping

This example shows how to use custom path mappings when running CI steps inside a container.

It is useful when the project code is not located in the root folder of the repository.

```yaml
name: Continuous Integration - Custom Container Path Mapping
on:
  push:
    branches: [main]
jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-nodejs/.github/workflows/continuous-integration.yml@95420be2b4dc2e832b3e754d8b3779309a4259b2 # 4.0.0
    permissions:
      id-token: write
      security-events: write
      contents: read
    with:
      container: |
        {
          "image": "ghcr.io/myorg/node-image:18-alpine",
          "pathMapping": {
            "/app": "./relative/path/to/app"
          }
        }
```

### Continuous Integration with Advanced Container Options

This example shows how to use advanced container options like environment variables, ports, volumes, credentials, and additional Docker options.

```yaml
name: Continuous Integration - Advanced Container Options

on:
  push:
    branches: [main]

jobs:
  continuous-integration:
    uses: hoverkraft-tech/ci-github-nodejs/.github/workflows/continuous-integration.yml@95420be2b4dc2e832b3e754d8b3779309a4259b2 # 4.0.0
    permissions:
      id-token: write
      security-events: write
      contents: read
    secrets:
      container-password: ${{ secrets.REGISTRY_PASSWORD }}
    with:
      container: |
        {
          "image": "ghcr.io/myorg/node-image:18-alpine",
          "env": {
            "NODE_ENV": "production",
            "CI": "true"
          },
          "options": "--cpus 2 --memory 4g",
          "ports": [3000, 8080],
          "volumes": ["/tmp:/tmp", "/cache:/workspace/cache"],
          "credentials": {
            "username": "myusername"
          }          
        }
```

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

Copyright © 2026 hoverkraft-tech

For more details, see the [license](http://choosealicense.com/licenses/mit/).

<!-- license:end -->

<!-- generated:start -->

---

This documentation was automatically generated by [CI Dokumentor](https://github.com/hoverkraft-tech/ci-dokumentor).

<!-- generated:end -->

<!--
// jscpd:ignore-end
-->
