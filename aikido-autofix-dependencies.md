# Dependency AutoFix instructions

## Fixing a vulnerable transitive dependency

Work through these steps in order.

1. Find the direct dependency that pulls in the vulnerable package (for example `express` -> `body-parser` -> `raw-body`).
2. If a newer version of that parent (or any other direct dependency in the chain) resolves the vulnerability, upgrade it. This is the preferred fix, and the lockfile changes that come from the upgrade are expected. Prefer the lowest version that fixes it, and a major bump is fine if it is the only parent version that fixes it. Say so in the PR description.
3. Only if no parent version resolves the vulnerability: do not work around it. Do not add an `overrides` (npm), `resolutions` (yarn) or `pnpm.overrides` entry, do not force the transitive package's version in the lockfile, and do not add the transitive package as a new direct dependency. Do not open a pull request. Leave the finding unfixed so a person can decide.

## Other rules

- Do not change the `engines` field or raise the minimum Node version.
- In the PR description, name the parent dependency that was upgraded and the vulnerable transitive package it fixes.
