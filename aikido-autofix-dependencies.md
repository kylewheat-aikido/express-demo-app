# Dependency AutoFix instructions

## Hard rule: no pins or overrides

Never add or edit `overrides` (npm), `resolutions` (yarn), `pnpm.overrides` (pnpm), `dependencyManagement` (Maven) or `dependencyOverrides` (sbt/Gradle) in any manifest.

Never add a direct dependency just to force a transitive version. Never edit a lockfile by hand to force a transitive package to a version its parent does not allow.

If the only way to fix a vulnerable transitive dependency is a pin or override, make no change and open no pull request. Leave the finding unfixed so a person can decide.

## What is allowed

Upgrading the direct (parent) dependency that pulls in the vulnerable package is always allowed, including a major version bump when it is the only parent version that fixes the issue. The lockfile changes that come from that upgrade are expected.

Work in this order:

1. Find the direct dependency that pulls in the vulnerable package (for example `express` -> `body-parser` -> `raw-body`).
2. If a newer version of that parent resolves the vulnerability, upgrade the parent. Prefer the lowest version that fixes it.
3. If no parent version resolves it, apply the hard rule above: make no change.

## Other rules

- Do not change the `engines` field or raise the minimum Node version.
- In the PR description, name the parent that was upgraded and the vulnerable transitive package it fixes.
