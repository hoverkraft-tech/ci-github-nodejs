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

Run native lint presets or a project command and validate each check's reports.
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

    # JSON array of lint presets: `auto`, `biome`, `eslint` or `astro`.
    # The default `["auto"]` prefers an existing lint:ci script, then uses a recognized
    # lint script to select among declared tools. Basic `biome lint .`, `eslint .` and
    # `astro check` scripts, including the presets' warning flags, select their tool even
    # when other engines are installed. Without a script, one declared tool is required.
    # Project-specific scripts and hooks require an explicit choice.
    #
    # Presets use installed tools and project configuration, and fail on warnings.
    # Biome emits SARIF, ESLint emits JSON, and Astro emits native diagnostics.
    #
    # Select multiple checks with `["biome","astro"]`. Explicit presets can accompany
    # an optional command. Every check runs even after an earlier failure; any failed
    # check fails the action.
    #
    # Default: `["auto"]`
    engines: '["auto"]'

    # Optional npm/pnpm/Yarn script, preserving package-manager lifecycle hooks.
    # Runs after explicit presets, or alone when engines is `["auto"]`.
    # Each check receives its own fresh CI_REPORTS_DIR. Custom commands write ESLint
    # JSON, SARIF or Checkstyle reports there, including subdirectories.
    # Common discovers and validates each check separately: another successful check
    # cannot satisfy a missing report. Available diagnostics are retained after failures.
    command: ""

    # JSON array of native preset or package-script arguments. Requires exactly one check.
    # Biome and ESLint check the current directory when omitted. Configure multiple tools
    # through their own configuration files.
    #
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

| **Input**               | **Description**                                                                                                                                                  | **Required** | **Default** |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------- |
| **`ignore-scripts`**    | Disable project and dependency lifecycle scripts during installation.                                                                                            | **false**    | `true`      |
|                         | Set false to allow installation hooks, subject to the package manager's script approval settings.                                                                |              |             |
|                         | Explicit commands are unaffected. Does not apply in container mode, which skips installation.                                                                    |              |             |
| **`working-directory`** | Working directory where lint commands are executed.                                                                                                              | **false**    | `.`         |
|                         | Can be absolute or relative to the repository root.                                                                                                              |              |             |
| **`container`**         | Whether running in container mode (skips checkout and node setup)                                                                                                | **false**    | `false`     |
| **`engines`**           | JSON array of lint presets: `auto`, `biome`, `eslint` or `astro`.                                                                                                | **false**    | `["auto"]`  |
|                         | The default `["auto"]` prefers an existing lint:ci script, then uses a recognized                                                                                |              |             |
|                         | lint script to select among declared tools. Basic `biome lint .`, `eslint .` and                                                                                 |              |             |
|                         | `astro check` scripts, including the presets' warning flags, select their tool even                                                                              |              |             |
|                         | when other engines are installed. Without a script, one declared tool is required.                                                                               |              |             |
|                         | Project-specific scripts and hooks require an explicit choice.                                                                                                   |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Presets use installed tools and project configuration, and fail on warnings.                                                                                     |              |             |
|                         | Biome emits SARIF, ESLint emits JSON, and Astro emits native diagnostics.                                                                                        |              |             |
|                         |                                                                                                                                                                  |              |             |
|                         | Select multiple checks with `["biome","astro"]`. Explicit presets can accompany                                                                                  |              |             |
|                         | an optional command. Every check runs even after an earlier failure; any failed                                                                                  |              |             |
|                         | check fails the action.                                                                                                                                          |              |             |
| **`command`**           | Optional npm/pnpm/Yarn script, preserving package-manager lifecycle hooks.                                                                                       | **false**    | -           |
|                         | Runs after explicit presets, or alone when engines is `["auto"]`.                                                                                                |              |             |
|                         | Each check receives its own fresh CI_REPORTS_DIR. Custom commands write ESLint                                                                                   |              |             |
|                         | JSON, SARIF or Checkstyle reports there, including subdirectories.                                                                                               |              |             |
|                         | Common discovers and validates each check separately: another successful check                                                                                   |              |             |
|                         | cannot satisfy a missing report. Available diagnostics are retained after failures.                                                                              |              |             |
| **`arguments`**         | JSON array of native preset or package-script arguments. Requires exactly one check.                                                                             | **false**    | `[]`        |
|                         | Biome and ESLint check the current directory when omitted. Configure multiple tools                                                                              |              |             |
|                         | through their own configuration files.                                                                                                                           |              |             |
| **`path-mapping`**      | Optional JSON object mapping native report source path prefixes to repository-relative directories.                                                              | **false**    | -           |
| **`source-sha`**        | Source commit tested by a prebuilt container; must equal the checked-out revision.                                                                               | **false**    | -           |
| **`source-prefix`**     | Repository-relative directory represented by a prebuilt working-directory. Required with source-sha outside GITHUB_WORKSPACE; use a dot for the repository root. | **false**    | -           |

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
