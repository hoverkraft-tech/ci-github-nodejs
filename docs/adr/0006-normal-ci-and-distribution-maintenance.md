# ADR 0006: Use normal CI and Common distribution maintenance

- Status: Accepted
- Date: 2026-12-12
- Partially supersedes [ADR 0005](0005-action-project-ci.md).

## Context

Detecting committed bundles in `continuous-integration.yml` couples ordinary
Node.js CI to GitHub Action distribution requirements. Applications and workspace
builds should not acquire bundle checks based on their file layout.

Generic CI already builds, tests and uploads artifacts. A separate action CI
workflow would duplicate orchestration that generic CI and Common already provide.

## Decision

Call generic `continuous-integration.yml` once per action package through a native
matrix. Packages with committed bundles request `build: '{"artifact":"dist"}'`.
Package scripts define build, lint and tests; repository security checks run once.

Common's existing `action-distributions.yml` consumes those artifacts directly:
CI compares them with committed output; the trusted completion caller can commit
them for authorized dependency PRs. No collector, second upload, extra build or
host/container test matrix is needed. Normal package tests and dedicated action
integration workflows remain responsible for behavior validation.

## Consequences

Application CI remains generic. Action maintenance lives in Common, with its
existing author, path and current-head guards. Missing output and stale chunks
fail comparison. Partial reruns cannot reuse earlier-attempt artifacts.

The trusted writer remains a separate `workflow_run` workflow; no App credentials
enter pull request jobs. Reports are published by the outer caller.

Release Common first using released Node.js tooling. Replace Node.js's candidate
Common pin with that release before merging, then release Node.js and update
Common's internal CI and provider candidates. This avoids mutual PR dependencies.
