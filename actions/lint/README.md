<!-- header:start -->

# ![Icon](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJmZWF0aGVyIGZlYXRoZXItY2hlY2stY2lyY2xlIiBjb2xvcj0iYmx1ZSI+PHBhdGggZD0iTTIyIDExLjA4VjEyYTEwIDEwIDAgMSAxLTUuOTMtOS4xNCI+PC9wYXRoPjxwb2x5bGluZSBwb2ludHM9IjIyIDQgMTIgMTQuMDEgOSAxMS4wMSI+PC9wb2x5bGluZT48L3N2Zz4=) GitHub Action: Lint

<div align="center">
  <img src="https://opengraph.githubassets.com/dd439f24a43a659779a2354d45d4908f35e39feb263e8b6bfd6009c9c69daaf5/hoverkraft-tech/ci-github-nodejs" width="60px" align="center" alt="Lint" />
</div>

---

<!-- header:end -->
<!-- badges:start -->

[![Marketplace](https://img.shields.io/badge/Marketplace-lint-blue?logo=github-actions)](https://github.com/marketplace/actions/lint)
[![Release](https://img.shields.io/github/v/release/hoverkraft-tech/ci-github-nodejs)](https://github.com/hoverkraft-tech/ci-github-nodejs/releases)
[![Stars](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)](https://img.shields.io/github/stars/hoverkraft-tech/ci-github-nodejs?style=social)

<!-- badges:end -->

<!--
// jscpd:ignore-start
-->
<!-- overview:start -->

## Overview

Run project lint commands and validate their native reports before publication.

Commands receive CI_REPORTS_DIR, a fresh directory for this execution. Write
required reports there; stale files in the project cannot satisfy the contract.
Missing or malformed reports fail even after a successful command. Available
diagnostics are retained after failures. Call common publish-ci-reports once after all checks.
Producer jobs require actions: read and contents: read, with source checked out and Git available (including in CI containers).

<!-- overview:end -->
<!-- usage:start -->

## Usage

```yaml
- uses: hoverkraft-tech/ci-github-nodejs/actions/lint@64632ba90b771d20337b737d8b0ccee0cb7bae58 # 3.1.2
  with:
    # Disable project and dependency lifecycle scripts during installation.
    # Set false to allow installation hooks, subject to the package manager's script approval settings.
    # Explicit commands are unaffected. Does not apply in container mode, which skips installation.
    #
    # Default: `true`
    ignore-scripts: "true"

    # Working directory where lint commands are executed.
    # Can be absolute or relative to the repository root.
    #
    # Default: `.`
    working-directory: .

    # Whether running in container mode (skips checkout and node setup)
    # Default: `false`
    container: "false"

    # npm/pnpm/Yarn script to run. Generate the declared native diagnostics under CI_REPORTS_DIR, for example Biome with --reporter=sarif --reporter-file="$CI_REPORTS_DIR/lint.sarif".
    # Default: `lint:ci`
    command: lint:ci

    # Optional JSON object mapping native report source path prefixes to repository-relative directories.
    path-mapping: ""

    # Source commit tested by a prebuilt container; must equal the checked-out revision.
    source-sha: ""

    # Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root.
    source-prefix: ""

    # Required native report paths relative to CI_REPORTS_DIR, one per line.
    # Default: `lint.sarif`
    lint-results: lint.sarif
```

<!-- usage:end -->
<!-- inputs:start -->

## Inputs

| **Input**               | **Description**                                                                                                                                                                   | **Required** | **Default**  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ------------ |
| **`ignore-scripts`**    | Disable project and dependency lifecycle scripts during installation.                                                                                                             | **false**    | `true`       |
|                         | Set false to allow installation hooks, subject to the package manager's script approval settings.                                                                                 |              |              |
|                         | Explicit commands are unaffected. Does not apply in container mode, which skips installation.                                                                                     |              |              |
| **`working-directory`** | Working directory where lint commands are executed.                                                                                                                               | **false**    | `.`          |
|                         | Can be absolute or relative to the repository root.                                                                                                                               |              |              |
| **`container`**         | Whether running in container mode (skips checkout and node setup)                                                                                                                 | **false**    | `false`      |
| **`command`**           | npm/pnpm/Yarn script to run. Generate the declared native diagnostics under CI_REPORTS_DIR, for example Biome with --reporter=sarif --reporter-file="$CI_REPORTS_DIR/lint.sarif". | **false**    | `lint:ci`    |
| **`path-mapping`**      | Optional JSON object mapping native report source path prefixes to repository-relative directories.                                                                               | **false**    | -            |
| **`source-sha`**        | Source commit tested by a prebuilt container; must equal the checked-out revision.                                                                                                | **false**    | -            |
| **`source-prefix`**     | Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root.                  | **false**    | -            |
| **`lint-results`**      | Required native report paths relative to CI_REPORTS_DIR, one per line.                                                                                                            | **false**    | `lint.sarif` |

<!-- inputs:end -->
<!-- secrets:start -->
<!-- secrets:end -->
<!-- outputs:start -->

## Outputs

| **Output**               | **Description**                                                       |
| ------------------------ | --------------------------------------------------------------------- |
| **`report-artifact-id`** | Native report bundle, including available diagnostics after failures. |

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
