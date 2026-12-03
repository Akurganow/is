---
contract_version: 4
---

# Constitution of Akurganow/is

## Read first

- README.md

## Departments

none

## Fence

- Lint (`npm run lint`, Biome with `--error-on-warnings`), the source type check (`npm run typecheck`), the test type check (`npm run typecheck:tests`), the build (`npm run build`) and the type check of consumers against the built declarations (`npm run test:types`) run on Linux on every push and pull request to main: .github/workflows/main.yml
- Jest tests (`npm test`) run on Node 20, 22, 24 and 26 on Linux and on the LTS and latest Node on macOS and Windows; one Linux Node 26 lane runs `npm run test:coverage`, and jest.config.js holds its 100% global threshold: .github/workflows/main.yml
- The Bun suite (`bun test`) runs on Bun 1.3.x and 1.4.x on Linux, macOS and Windows, with no install step: .github/workflows/main.yml
- Smoke tests of the built package (`npm run test:dist`) run on Node 18.18.0, 18, 20, 22, 24 and 26 on Linux, and on Node 18 and 26 on macOS and Windows: .github/workflows/main.yml
- The fence tests the built `lib` folder through the package's own name, not the packed tarball. A wrong `files` list in package.json passes it.
- The release job runs on every push to main without waiting for the fence: .github/workflows/release.yml

## Regression proof

- npm run lint
- npm run typecheck
- npm run typecheck:tests
- npm run test:coverage
- npm run test:bun
- npm run build
- npm run test:types
- npm run test:dist

## Not judged

- package-lock.json
- CHANGELOG.md

## Execution

- Run code only in a copy under the run directory. Never run it in the clone.
- The tree expects the Node version named in .node-version for development.
- The tree expects npm, as package-lock.json shows. Install with `npm ci --ignore-scripts`, as the workflows do.
- `npm run test:bun` expects Bun, as the test-bun job of .github/workflows/main.yml does.
- `npm run test:dist` and `npm run test:types` need `npm run build` first.

## Executor loads

none

## Labels

- `needs-human` (owner attention): Lawman cannot decide this issue alone. A person decides on it.
- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements or additions to documentation
- `dependencies`: Pull requests that update a dependency file

## Licenses

reaches copies
use non-commercial
sources none
