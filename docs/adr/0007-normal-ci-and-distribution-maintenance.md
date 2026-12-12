# ADR 0007: Use normal CI and Common distribution maintenance

- Status: Accepted
- Date: 2026-12-12
- Supersedes: [ADR 0006](0006-focused-action-ci.md)

## Decision

Remove `action-ci.yml`. Generic `continuous-integration.yml` already builds,
tests and uploads artifacts. Its caller requests `build: '{"artifact":"dist"}'`
for packages with committed bundles. One native matrix lists all action packages.

Common's existing `action-distributions.yml` consumes those artifacts directly:
CI compares them with committed output; the trusted completion caller can commit
them for authorized dependency PRs. No collector, second upload, extra build or
host/container test matrix is needed. Normal package tests and dedicated action
integration workflows remain responsible for behavior validation.

## Consequences

Application CI remains generic. Action maintenance lives in Common, with its
existing author, path and current-head guards. Missing output and stale chunks
fail comparison. Partial reruns cannot reuse earlier-attempt artifacts.

Release Common first using released Node.js tooling. Replace Node.js's candidate
Common pin with that release before merging, then release Node.js and update
Common's internal CI and provider candidates. This avoids mutual PR dependencies.
