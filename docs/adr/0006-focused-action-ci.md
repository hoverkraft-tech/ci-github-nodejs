# ADR 0006: Separate action distribution checks from generic CI

- Status: Superseded by [ADR 0007](0007-normal-ci-and-distribution-maintenance.md)
- Date: 2026-12-09
- Partially supersedes [ADR 0005](0005-action-project-ci.md).

## Context

Detecting committed bundles in `continuous-integration.yml` couples ordinary
Node.js CI to GitHub Action distribution requirements. Changing detection from
action manifests to tracked files does not remove that responsibility. Applications
and workspace builds should not acquire bundle checks based on their file layout.

## Decision

Use a focused `action-ci.yml` for bundled action packages. It calls generic CI for
build, lint and source tests, requesting a normal build artifact. It restores that
artifact for Common's existing collector and checks distribution freshness.
Common's isolation action tests the committed bundle on a host and in a container.
Generic CI has no knowledge of action distributions or `ACTION_ENTRYPOINT`.

Keep one caller entry per package. The focused workflow accepts only the package
directory and a flag to run repository security checks once in a caller matrix.
It does not mirror generic CI's configuration surface. Packages with different
requirements can compose generic CI and the existing Common actions directly.

## Consequences

Bundled packages must provide a build script producing committed `dist/index.js`
and contract tests accepting `ACTION_ENTRYPOINT`. The build runs once. Restoring
the whole output directory also detects deleted chunks. A successful build remains
collectable when unrelated checks fail, and collection precedes the freshness
failure so dependency updates can be repaired.

Verification uses a separate read-only job and the existing Ubuntu build artifact
layout. The trusted writer remains a separate `workflow_run` workflow; no App
credentials enter pull request jobs. Reports are published by the outer caller.
Packages without bundles keep using generic CI directly.
