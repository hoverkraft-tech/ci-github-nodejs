# Continuous Integration - GitHub - Node.js

![GitHub Verified Creator](https://img.shields.io/badge/GitHub-Verified%20Creator-4493F8?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSJyZ2IoNjgsIDE0NywgMjQ4KSI+CiAgPHBhdGggZD0ibTkuNTg1LjUyLjkyOS42OGMuMTUzLjExMi4zMzEuMTg2LjUxOC4yMTVsMS4xMzguMTc1YTIuNjc4IDIuNjc4IDAgMCAxIDIuMjQgMi4yNGwuMTc0IDEuMTM5Yy4wMjkuMTg3LjEwMy4zNjUuMjE1LjUxOGwuNjguOTI4YTIuNjc3IDIuNjc3IDAgMCAxIDAgMy4xN2wtLjY4LjkyOGExLjE3NCAxLjE3NCAwIDAgMC0uMjE1LjUxOGwtLjE3NSAxLjEzOGEyLjY3OCAyLjY3OCAwIDAgMS0yLjI0MSAyLjI0MWwtMS4xMzguMTc1YTEuMTcgMS4xNyAwIDAgMC0uNTE4LjIxNWwtLjkyOC42OGEyLjY3NyAyLjY3NyAwIDAgMS0zLjE3IDBsLS45MjgtLjY4YTEuMTc0IDEuMTc0IDAgMCAwLS41MTgtLjIxNUwzLjgzIDE0LjQxYTIuNjc4IDIuNjc4IDAgMCAxLTIuMjQtMi4yNGwtLjE3NS0xLjEzOGExLjE3IDEuMTcgMCAwIDAtLjIxNS0uNTE4bC0uNjgtLjkyOGEyLjY3NyAyLjY3NyAwIDAgMSAwLTMuMTdsLjY4LS45MjhjLjExMi0uMTUzLjE4Ni0uMzMxLjIxNS0uNTE4bC4xNzUtMS4xNGEyLjY3OCAyLjY3OCAwIDAgMSAyLjI0LTIuMjRsMS4xMzktLjE3NWMuMTg3LS4wMjkuMzY1LS4xMDMuNTE4LS4yMTVsLjkyOC0uNjhhMi42NzcgMi42NzcgMCAwIDEgMy4xNyAwWk03LjMwMyAxLjcyOGwtLjkyNy42OGEyLjY3IDIuNjcgMCAwIDEtMS4xOC40ODlsLTEuMTM3LjE3NGExLjE3OSAxLjE3OSAwIDAgMC0uOTg3Ljk4N2wtLjE3NCAxLjEzNmEyLjY3NyAyLjY3NyAwIDAgMS0uNDg5IDEuMThsLS42OC45MjhhMS4xOCAxLjE4IDAgMCAwIDAgMS4zOTRsLjY4LjkyN2MuMjU2LjM0OC40MjQuNzUzLjQ4OSAxLjE4bC4xNzQgMS4xMzdjLjA3OC41MDkuNDc4LjkwOS45ODcuOTg3bDEuMTM2LjE3NGEyLjY3IDIuNjcgMCAwIDEgMS4xOC40ODlsLjkyOC42OGMuNDE0LjMwNS45NzkuMzA1IDEuMzk0IDBsLjkyNy0uNjhhMi42NyAyLjY3IDAgMCAxIDEuMTgtLjQ4OWwxLjEzNy0uMTc0YTEuMTggMS4xOCAwIDAgMCAuOTg3LS45ODdsLjE3NC0xLjEzNmEyLjY3IDIuNjcgMCAwIDEgLjQ4OS0xLjE4bC42OC0uOTI4YTEuMTc2IDEuMTc2IDAgMCAwIDAtMS4zOTRsLS42OC0uOTI3YTIuNjg2IDIuNjg2IDAgMCAxLS40ODktMS4xOGwtLjE3NC0xLjEzN2ExLjE3OSAxLjE3OSAwIDAgMC0uOTg3LS45ODdsLTEuMTM2LS4xNzRhMi42NzcgMi42NzcgMCAwIDEtMS4xOC0uNDg5bC0uOTI4LS42OGExLjE3NiAxLjE3NiAwIDAgMC0xLjM5NCAwWk0xMS4yOCA2Ljc4bC0zLjc1IDMuNzVhLjc1Ljc1IDAgMCAxLTEuMDYgMEw0LjcyIDguNzhhLjc1MS43NTEgMCAwIDEgLjAxOC0xLjA0Mi43NTEuNzUxIDAgMCAxIDEuMDQyLS4wMThMNyA4Ljk0bDMuMjItMy4yMmEuNzUxLjc1MSAwIDAgMSAxLjA0Mi4wMTguNzUxLjc1MSAwIDAgMSAuMDE4IDEuMDQyWiI+PC9wYXRoPgo8L3N2Zz4K)
[![Continuous Integration](https://github.com/hoverkraft-tech/ci-github-nodejs/actions/workflows/__main-ci.yml/badge.svg)](https://github.com/hoverkraft-tech/ci-github-nodejs/actions/workflows/__main-ci.yml)
[![GitHub tag](https://img.shields.io/github/tag/hoverkraft-tech/ci-github-nodejs?include_prereleases=&sort=semver&color=blue)](https://github.com/hoverkraft-tech/ci-github-nodejs/releases/)
[![License](https://img.shields.io/badge/License-MIT-blue)](#license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Opinionated GitHub Actions and reusable workflows for Node.js continuous integration pipelines.

---

## Overview

This repository centralizes the Hoverkraft toolkit for building, testing, and shipping Node.js projects on GitHub. It bundles:

- Composite actions that detect project tooling, manage dependencies, and bootstrap runtimes.
- Reusable workflows that apply those actions to deliver consistent CI pipelines across repositories.

## Prerequisites

Use these actions and workflows on GitHub.com with GitHub-hosted runners or self-hosted runners version 2.336.0 or newer. Internal action composition uses GitHub's native `$/` references, which are unavailable on GitHub Enterprise Server.

## Actions

### CI Actions

_Actions for continuous integration steps: build, lint, and test._

#### - [Build](actions/build/README.md)

#### - [Lint](actions/lint/README.md)

#### - [Test](actions/test/README.md)

### Package Actions

- [Discover public packages](actions/package/discover/README.md)
- [Create a package tarball](actions/package/create/README.md)
- [Test a package tarball](actions/package/test/README.md)
- [Publish a package tarball](actions/package/publish/README.md)
- [Restore a published package](actions/package/restore/README.md)

### Release Actions

- [Prepare a package release](actions/release/prepare/README.md)
- [Verify a prepared release](actions/release/verify/README.md)
- [Draft a package release](actions/release/draft/README.md)
- [Finalize a release](actions/release/finalize/README.md)

### Dependencies

_Actions dedicated to caching and validating Node.js dependencies._

#### - [Dependencies cache](actions/dependencies-cache/README.md)

#### - [Has installed dependencies](actions/has-installed-dependencies/README.md)

### Environment setup

_Actions focused on discovering and preparing the Node.js environment._

#### - [Get package manager](actions/get-package-manager/README.md)

#### - [Setup node](actions/setup-node/README.md)

## Reusable Workflows and Guides

### Continuous Integration

- [Continuous Integration](.github/workflows/continuous-integration.md): documentation for the reusable Node.js CI workflow.
- [Action CI](.github/workflows/action-ci.md): build, lint, test and validate a committed Node.js action bundle.

### Release

- [Release packages](.github/workflows/release.md): setup, manual and scheduled releases, recovery and workflow reference.

## Contributing

Contributions are welcome! Please review the [contributing guidelines](CONTRIBUTING.md) before opening a PR.

### Action Structure Pattern

All actions follow a consistent layout:

```text
actions/{category}/{action-name}/
├── action.yml          # Action definition with inputs/outputs
├── README.md           # Usage documentation and examples
└── index.js / scripts  # Optional Node.js helpers (when required)
```

### Development Standards

#### Action Definition Standards

1. **Consistent branding**: Use `author: hoverkraft` with `color: blue` and a meaningful `icon`.
2. **Pinned dependencies**: Reference third-party actions via exact SHAs to guarantee reproducibility.
3. **Input validation**: Validate critical inputs early within composite steps or supporting scripts.
4. **Idempotent steps**: Ensure actions can run multiple times without leaving residual state in the workspace.
5. **Multi-platform support**: Test actions in both `ubuntu-latest` and `windows-latest` runners when applicable.
6. **Cross-platform compatibility**: Uses `actions/github-script` steps for cross-platform compatibility. Avoid `run` steps.
7. **Logging**: Use structured logs with clear prefixes (`[build-image]`, `[helm-test-chart]`, …) to simplify debugging.
8. **Security**: Avoid shell interpolation with untrusted inputs; prefer parameterized commands or `set -euo pipefail` wrappers.

#### File Conventions

- **Tests**: Located in `tests/` with fixtures for container builds and chart-testing scenarios.
- **Workflows**: Reusable definitions live in `.github/workflows/`; internal/private workflows are prefixed with `__`.

#### JavaScript Development Patterns

- Encapsulate reusable logic in modules under the action directory (for example, `actions/my-action/index.js`).
- Prefer async/await with explicit error handling when interacting with the GitHub API or filesystem.
- Centralize environment variable parsing and validation to keep composite YAML lean.

### Development Workflow

#### Linting & Testing

```bash
make lint                 # Run the dockerized Super Linter
make lint-fix             # Attempt auto-fixes for lint findings
```

## Author

🏢 **Hoverkraft <contact@hoverkraft.cloud>**

- Site: [https://hoverkraft.cloud](https://hoverkraft.cloud)
- GitHub: [@hoverkraft-tech](https://github.com/hoverkraft-tech)

## License

This project is licensed under the MIT License.

SPDX-License-Identifier: MIT

Copyright © 2023 [Hoverkraft](https://hoverkraft.cloud).

For more details, see the [license](http://choosealicense.com/licenses/mit/).
