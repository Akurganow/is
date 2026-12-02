# Repo Maintenance Plan

Source: `recon/2026-12-02-recon-dossier.md`. Each stage runs in its own child session and ships as its own draft PR.
Each child plans, writes tests first where code changes, verifies, and self-reviews with `code-review`.
The parent session then reviews the diff independently. The owner merges.

## Decisions (2026-12-02)

- Dev dependencies go to the latest versions, majors included. Each migration ships as a separate PR.
- `engines.node` stays `>=18.18.0`. CI gains a lane for every supported line (18, 20, 22, 24, 26).
- Cross-realm policy for `instanceof` checks: postponed.
- Remove the Copilot setup workflow.
- Drop the local release path (`release` script, `dotenv-cli`, `.env.example`).
- API polish (camel-case aliases, type predicates, JSDoc) ships as a minor release.
- `FUNDING.yml` stays.

## Stages

| # | Stage | Depends on | Touches | Release effect |
|---|---|---|---|---|
| 1 | Biome 2.6 migration | — | `biome.json`, workflows (format), README (format), lockfile (Biome only) | none |
| 3a | Sparse-array fix in `isArrayOf`/`isArrayOfSame` | — | `src/utils`, tests, README | patch |
| 2 | Lockfile refresh, `glob`/`minimatch` overrides, patch bumps | 1 | `package.json`, lockfile | none |
| 2b | Node 26 for development, `@types/node` 26 | 2 | `.node-version`, `package.json`, lockfile | none |
| 4 | CI: Node 18–26 lane, built-package test, coverage threshold, `typecheck` | 1, 2b | workflows, tests, `jest.config.js` | none |
| 5 | Hygiene: remove Copilot workflow and local release path | 2 | workflows, `package.json`, lockfile, README | none |
| 6 | API polish: aliases, type predicates, JSDoc | 3a | `src/`, tests, README | minor |

Superseded PRs to close after stage 2 merges: #194, #198, #199. PR #200 closes after stage 2b.
