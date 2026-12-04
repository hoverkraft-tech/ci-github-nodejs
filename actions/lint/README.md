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

Run a native lint preset or a project command and validate its reports before publication.

### Engine presets

The default `engine: auto` uses an existing `lint:ci` script first. Otherwise, it
selects exactly one declared Biome or ESLint dependency. Ambiguous projects and
project-specific lint scripts or hooks require an explicit engine or command.
Failed runs never switch engines.

| Preset   | Native reports |
| -------- | -------------- |
| `biome`  | SARIF          |
| `eslint` | ESLint JSON    |

Presets run installed tools with native reporting and fail on warnings. They
require no additional CI script or reporter package. Project configuration owns
linter rules. Native arguments are a JSON array, for example `arguments: '["src"]'`;
presets check the current directory when omitted.

### Custom commands and native reports

An explicit `command` selects a package script and requires `engine: auto`.
Use it for multiple tools or setup hooks. The action preserves package-manager
lifecycle behavior and does not inject tool-specific reporting flags.

Commands receive CI_REPORTS_DIR, a fresh directory for this execution. Write
required reports there; stale files in the project cannot satisfy the contract.
Missing or malformed reports fail even after a successful command. Available
diagnostics are retained after failures. Custom lint commands can emit ESLint JSON,
SARIF or Checkstyle. Reports are discovered automatically, including subdirectories,
then Common validates and converts them. No report filenames need declaring.

### Report publication

Producer jobs require `actions: read` and `contents: read`, with source checked out
and Git available, including in CI containers. Publish the artifacts once from the
outer workflow. See [continuous integration](../../.github/workflows/continuous-integration.md#report-publication)
for publication and the separate completion gate.

<!-- overview:end -->
<!-- usage:start -->

## Usage

```yaml
- uses: hoverkraft-tech/ci-github-nodejs/actions/lint@36be3d131d95b6a0987a8819b7846f52369b8aac # feat/native-github-coverage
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

    # Lint preset, `auto`, `biome` or `eslint`. Presets configure reports without a lint:ci script. An explicit command requires auto.
    # Default: `auto`
    engine: auto

    # Optional npm/pnpm/Yarn script replacing preset execution. The script writes supported native diagnostics under CI_REPORTS_DIR. Automatic selection prefers an existing lint:ci script, preserving project checks and package-manager lifecycle behavior.
    command: ""

    # JSON array of native preset arguments or custom package-script arguments. Presets check the current directory when omitted.
    # Default: `[]`
    arguments: "[]"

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

| **Input**               | **Description**                                                                                                                                                                                                                                          | **Required** | **Default** |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| **`ignore-scripts`**    | Disable project and dependency lifecycle scripts during installation.                                                                                                                                                                                    | **false**    | `true`      |
|                         | Set false to allow installation hooks, subject to the package manager's script approval settings.                                                                                                                                                        |              |             |
|                         | Explicit commands are unaffected. Does not apply in container mode, which skips installation.                                                                                                                                                            |              |             |
| **`working-directory`** | Working directory where lint commands are executed.                                                                                                                                                                                                      | **false**    | `.`         |
|                         | Can be absolute or relative to the repository root.                                                                                                                                                                                                      |              |             |
| **`container`**         | Whether running in container mode (skips checkout and node setup)                                                                                                                                                                                        | **false**    | `false`     |
| **`engine`**            | Lint preset, `auto`, `biome` or `eslint`. Presets configure reports without a lint:ci script. An explicit command requires auto.                                                                                                                         | **false**    | `auto`      |
| **`command`**           | Optional npm/pnpm/Yarn script replacing preset execution. The script writes supported native diagnostics under CI_REPORTS_DIR. Automatic selection prefers an existing lint:ci script, preserving project checks and package-manager lifecycle behavior. | **false**    | -           |
| **`arguments`**         | JSON array of native preset arguments or custom package-script arguments. Presets check the current directory when omitted.                                                                                                                              | **false**    | `[]`        |
| **`path-mapping`**      | Optional JSON object mapping native report source path prefixes to repository-relative directories.                                                                                                                                                      | **false**    | -           |
| **`source-sha`**        | Source commit tested by a prebuilt container; must equal the checked-out revision.                                                                                                                                                                       | **false**    | -           |
| **`source-prefix`**     | Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root.                                                                                         | **false**    | -           |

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
