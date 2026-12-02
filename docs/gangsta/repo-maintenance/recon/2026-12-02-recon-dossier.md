---
heist: repo-maintenance
date: 2026-12-02
status: pending-review
---

# Reconnaissance Dossier: Repo Maintenance

## Objective

Bring `@plq/is` up to date in stages: security alerts, dependency updates, code defects, runtime targets, tests and CI.
This phase is investigation only. No code changed.

## Codebase Overview

- Zero-dependency TypeScript library, 52 named exports, published as `@plq/is@1.7.0` (npm, 2026-08-21, tag `v1.7.0`).
- Sources: `src/index.ts` (barrel) and 53 one-function modules in `src/utils/`.
- Dual build: CJS in `lib/`, ESM in `lib/esm/` with a `type: module` marker written by `scripts/finalize-esm-build.cjs`.
- Tooling: TypeScript 7.0.2, Biome 2.5.15 (lint and format), Jest 30.5.2 with `@swc/jest`, Bun test lane, release-it in CI with npm provenance.
- CI (`.github/workflows/main.yml`): lint plus test typecheck, Jest on 3 OS × `lts/*`/`latest`, Bun on 3 OS × 1.3.x/1.4.x, build.
- Release (`.github/workflows/release.yml`): on push to `main`, gated on `feat`/`fix`/`perf`/breaking commits.

### Local verification on the current `main` (aa525da)

| Check | Result |
|---|---|
| `npm run lint` | pass, 1 info: `biome.json:2` schema 2.5.9, installed 2.5.15 |
| `npm run typecheck`, `npm run typecheck:tests` | pass |
| `npx jest --coverage` | 14 suites, 2323 tests pass, 100% statements/branches/functions/lines |
| `bun test` (1.4.4) | 2323 pass |
| `npm run build` | pass; CJS and ESM entry points each expose 52 exports |
| `npm pack --dry-run` | 220 files, 19.7 kB |

## Security Findings

The Dependabot alerts API returns 403 for this session's token, so the alert list comes from `npm audit` against the same lockfile.
Every finding sits in devDependencies. The published package has no runtime dependencies, so users are not affected.

`npm audit` on `main`: 26 vulnerabilities (1 critical, 6 high, 19 moderate).

| Package | Severity | Path | Fixed by |
|---|---|---|---|
| `cross-spawn` 7.0.6 | critical (GHSA-ghv9-86vm-4v8m) | `dotenv-cli`, `jest` → `execa` | lockfile refresh (7.1.2) |
| `undici` 7.29.1 | high, 8 advisories | `release-it` | lockfile refresh (7.30.2) |
| `basic-ftp`, `get-uri`, `pac-proxy-agent`, `proxy-agent` | high | `release-it` | lockfile refresh |
| `ip-address` | moderate | `release-it` → proxy chain | lockfile refresh |
| `glob` 10.5.0/13.0.6, `minimatch` 9.0.9/10.2.6 | moderate | `jest` → `@jest/reporters`, `test-exclude` | no upstream fix |

Audit of open PR lockfiles:

- PR #194 (lock-file maintenance): 18 moderate left, all from `glob`/`minimatch` under Jest.
- PR #199 (Dependabot, undici + release-it 21.1.2): 25 left. It fixes only `undici`; `release-it` 21.1.2 is still in the vulnerable range.

Jest 30.5.2 is the latest release. `@jest/reporters` pins `glob ^13.0.6` and `test-exclude` 7 pins `minimatch ^10`.
Only npm `overrides` (`glob` 15, `minimatch` 11.0.10) or a Jest release can clear the moderate findings.

On `main`, Dependabot update jobs for `glob` (2026-12-01) and `basic-ftp` (2026-11-13) fail: the vulnerable versions are pinned by parent ranges.

## Open Pull Requests

| PR | Author | Content | CI | Assessment |
|---|---|---|---|---|
| #194 | Renovate | lockfile maintenance | lint fails | Pulls Biome 2.6.9, which formats YAML and Markdown. Fixes the critical and high alerts. |
| #198 | Renovate | "all non-major" | green | Diff changes only `.node-version` (24.22.0 → 24.23.0). The npm bumps listed in the body are absent from the diff. |
| #199 | Dependabot | undici 7.30.1, release-it 21.1.2 | green | Superseded by #194. |
| #200 | Renovate | Node 26, `@types/node` 26 | green | Major update of the development Node and test types. |

The Renovate dashboard (issue #46) reports "Config Migration Needed".

### Root cause of the #194 lint failure

Biome 2.6.9 formats YAML and Markdown files. Reproduced locally with 2.6.9:

- `biome.json:2` schema mismatch (info).
- Format errors in `.github/workflows/copilot-setup-steps.yml`, `main.yml`, `release.yml`, `CHANGELOG.md` and `README.md`.

The workflows use 4-space YAML indent, Biome wants 2. `CHANGELOG.md` is written by release-it, so Biome must ignore it or each release breaks lint.

## Code Findings

### Defects

1. **Sparse arrays pass `isArrayOf` and `isArrayOfSame`.**
   `some`/`every` skip holes (`src/utils/is-array-of.ts:18`, `src/utils/is-array-of-same.ts:20`).
   `isArrayOf([1, , 2], 'number')` returns `true`, though `value[1]` is `undefined`.
   `isArrayOf([, ,], 'number')` and `isArrayOfSame([, ,])` also return `true`. No test covers holes.

2. **Cross-realm behaviour is inconsistent.**
   Ten modules use `instanceof`: `is-arraybuffer`, `is-data-view`, `is-date`, `is-error`, `is-map`, `is-regexp`, `is-set`, `is-weakmap`, `is-weakset` and `is-empty-object`.
   They return `false` for values from a `node:vm` context or an iframe.
   `isArray`, typed-array checks, `isPromise`, `isPlainObject` and the function checks work across realms.
   Consequence: `isEmpty(<Map from another realm>)` returns `false`.
   The README (line 498) documents cross-realm support for typed arrays only.

### Limitations and API inconsistencies (no fix without a decision)

3. `isFunction` returns `false` for async, generator and async-generator functions (tag check, `src/utils/is-function.ts:5`). README line 61 documents this, so it is intended. A change would break the API.
4. `isClass` uses a source-text regex. It returns `false` for `class/**/A {}`, bound classes and native classes such as `Map`. The README covers only the transpiled-ES5 case.
5. `isArraybuffer` returns `false` for `SharedArrayBuffer`. Undocumented.
6. `isPlainObject` accepts any object whose prototype has a `null` prototype, for example `Object.create(Object.create(null, { x: { value: 1 } }))`. The rule exists to accept another realm's `Object.prototype`; the side effect is undocumented.
7. Export names differ from function names: `isArraybuffer`/`isArrayBuffer`, `isRegexp`/`isRegExp`, `isBigint`/`isBigInt`, `isWeakmap`/`isWeakMap`, `isNaN`/`isNan`. Adding camel-case aliases would not break anything.
8. `isEmptyArray`, `isEmptyObject`, `isEmptyString`, `isPrimitive`, `isClass`, `isArrayOf` and `isArrayOfSame` return a plain `boolean`, with no type predicate. A predicate on `isEmptyString` needs care: whitespace-only strings are "empty", so `value is ''` is wrong and `value is string` breaks narrowing in the false branch.

### Code hygiene

9. `hasConstructorNamed` is duplicated in `src/utils/is-async-function.ts:3` and `src/utils/is-generator-function.ts:3`.
10. JSDoc exists in about 12 of 53 modules.
11. `tsconfig.json` repeats eight flags that `strict: true` already enables.

## Targets

| Item | Value | Notes |
|---|---|---|
| `engines.node` | `>=18.18.0` (`package.json:26`) | Node 18 and Node 20 are end-of-life. CI never runs Node 18, 20 or 22. |
| Emit target | ES2022 | Runs on Node 16.9+, so the runtime does not force an engines change. |
| `.node-version` (dev, CI lint/build/release) | 24.22.0 | Node 26 is the active LTS since October 2026 (PR #200). |
| CI Node matrix | `lts/*`, `latest` (`main.yml:49-50`) | The declared minimum is never tested. |
| CI Bun matrix | 1.3.x, 1.4.x (`main.yml:76`) | Current. |
| `@types/node` | ^24 | Test-only. Source compiles with `types: []`. |

Raising `engines` to an LTS line is a breaking change and needs a major release.
Keeping `>=18.18.0` requires a CI lane on the minimum version.

## Existing Test Coverage

- Jest: 14 suites under `__tests__/`, 2323 tests, 100% coverage. `type-matrix.test.ts` runs every check against a shared value matrix and covers spoofing and cross-realm cases for typed arrays and function checks.
- Bun runs the same suite without installing dependencies.
- Gaps:
  - No sparse-array cases.
  - No cross-realm cases for the `instanceof`-based checks; they would fail today.
  - No test of the built package: CJS `require`, ESM named imports, `.d.ts` resolution under `node16` and `bundler`. Only a manual smoke run checks this.
  - CI enforces no coverage threshold.
- `@arethetypeswrong/cli` and `publint` were not run. The session's permission policy blocked executing packages downloaded with `npx`.

## Repository Hygiene

- `.github/workflows/copilot-setup-steps.yml` serves the GitHub Copilot agent only. Keep it only if Copilot is still in use.
- `.github/FUNDING.yml` is fully commented out.
- `.env.example` holds `GITHUB_TOKEN` for the local `npm run release` script. CI now releases with `GITHUB_TOKEN` and provenance, so the local path and `dotenv-cli` may be obsolete.
- Renovate and Dependabot security updates both run, and they produced overlapping PRs (#199 vs #194).
- Secret scanning and push protection are disabled on this public repository.

## Relevant Ledger Entries

`docs/gangsta/` holds no insights, fails or constitution. No ledger entries apply.

## Risks and Unknowns

- The exact Dependabot alert list is unknown: the API returned 403. The `npm audit` mapping relies on the same advisories.
- Overriding `glob`/`minimatch` across a major version inside Jest could break coverage collection. It needs a full test run.
- Merging #198 as-is changes only `.node-version`; its body is misleading.
- Changing `instanceof` checks to tag-based checks alters results for spoofed `Symbol.toStringTag` values. `isEmptyObject` relies on `instanceof` to reject tag-spoofed Map/Set subclasses.

## Recommended Scope

Staged, one PR per stage:

1. **Security and lockfile.** Reconcile Biome 2.6: migrate `biome.json`, format the workflows, exclude `CHANGELOG.md`. Then land the lockfile refresh, close #199 as superseded and decide on `glob`/`minimatch` overrides.
2. **Dependencies and targets.** Node 26 for development and CI (#200). Decide on `engines`: keep it and add a minimum-version CI lane, or raise it in a major release. Run the Renovate config migration.
3. **Defects.** Fix sparse-array handling in `isArrayOf`/`isArrayOfSame` (test first). Decide the cross-realm policy for `instanceof` checks.
4. **Tests and CI.** Add a built-package test (CJS, ESM, types), a coverage threshold and `npm run typecheck`.
5. **API polish (optional, minor release).** Camel-case aliases, type predicates, JSDoc, shared `hasConstructorNamed`.
6. **Hygiene.** Decide on the Copilot workflow, `FUNDING.yml`, the local release path and secret scanning.
