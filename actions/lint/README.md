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

The default `engines: '["auto"]'` uses an existing `lint:ci` script first.
Otherwise, it selects one declared Biome, ESLint or Astro check dependency.
Project-specific scripts and hooks require an explicit choice.

Select multiple presets with `engines: '["biome","astro"]'`. An optional
`command` adds a package script after those presets. A command with the default
auto selection runs only that script. Every selected check runs even after an
earlier failure; the action fails if any check fails.

| Preset   | Native reports    |
| -------- | ----------------- |
| `biome`  | SARIF             |
| `eslint` | ESLint JSON       |
| `astro`  | Astro diagnostics |

Presets use installed tools, project configuration and native reporting options.
They fail on warnings. Native `arguments` are a JSON array and apply only when
exactly one check is selected; configure multiple tools through their own files.

### Custom commands and native reports

`command` names an npm/pnpm/Yarn script and preserves package-manager lifecycle
hooks. Each check receives its own fresh CI_REPORTS_DIR. Custom commands write
supported ESLint JSON, SARIF or Checkstyle there, including subdirectories.

Common discovers and validates each check's reports separately. Missing or
malformed reports fail the action, even when another check produced valid reports.
Available diagnostics are retained after failures. No report filenames need declaring.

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

    # JSON array of lint presets, `biome`, `eslint` or `astro`. Use `auto` alone for automatic selection. Explicit presets run alongside an optional custom command.
    # Default: `["auto"]`
    engines: '["auto"]'

    # Optional npm/pnpm/Yarn script. It runs after explicit presets, or alone with auto. The script writes supported native diagnostics under its CI_REPORTS_DIR.
    command: ""

    # JSON array of native preset or package-script arguments. Requires exactly one check. Biome and ESLint check the current directory when omitted.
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
| **`engines`**           | JSON array of lint presets, `biome`, `eslint` or `astro`. Use `auto` alone for automatic selection. Explicit presets run alongside an optional custom command.   | **false**    | `["auto"]`  |
| **`command`**           | Optional npm/pnpm/Yarn script. It runs after explicit presets, or alone with auto. The script writes supported native diagnostics under its CI_REPORTS_DIR.      | **false**    | -           |
| **`arguments`**         | JSON array of native preset or package-script arguments. Requires exactly one check. Biome and ESLint check the current directory when omitted.                  | **false**    | `[]`        |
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
