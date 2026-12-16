# Node → Bun: evaluation for `name-day-calendar`

_Date: 2026-12-16 · Bun 1.4.4 vs Node 22 (`.nvmrc` pins v22.12.0)_

## Decision (update)

**Migrated to Bun + TypeScript 7, following the setup already used in
[mocks-to-playwright](https://github.com/peterknezek/mocks-to-playwright).** Keeping both repos on one toolchain
outweighs the small-gains argument below. Switching ESLint to oxlint also removes the typescript-eslint / TS 7 blocker,
so the side-by-side TS 6 setup described further down is not needed.

| Before                                              | After                                                                                                                       |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| npm, `package-lock.json`, `.nvmrc`                  | Bun 1.4.4, `bun.lock`, `.bun-version`                                                                                       |
| TypeScript 5.9, `tsc` compile step for `scripts/`   | TypeScript 7; `bun check` type-checks, `tsc` 7 only emits `.d.ts` (`tsconfig.build.json`); Bun runs `scripts/*.ts` directly |
| ESLint + typescript-eslint + simple-import-sort     | `oxlint --type-aware --deny-warnings` (`oxlint-tsgolint`)                                                                   |
| Prettier (`.prettierrc`)                            | `bun fmt` (same options in `bunfig.toml` `[fmt]`)                                                                           |
| Vitest + `@vitest/coverage-v8`                      | `bun test --coverage` (`import … from 'bun:test'`)                                                                          |
| esbuild, dual `index.cjs` + `index.mjs`             | `Bun.build` in `scripts/build.ts`, **ESM only** (`dist/index.js`, `"type": "module"`, `exports` map)                        |
| `setup-node`, `npm ci`, semantic-release npm plugin | `setup-bun` + Node 24, `bun publish` via `@semantic-release/exec`                                                           |

What still runs on Node: CI loads `dist/` with Node (`bun run test:node`), both with `import` and with `require()`,
because the package's users run it on Node.

Changes visible to consumers:

- **CommonJS build dropped: the package is ESM only** and needs Node.js 20.19+ or 22.12+ (`engines`), the same as
  mocks-to-playwright. On those versions CommonJS code can still `require('name-day-calendar')` (require(esm)).
  Older Node versions and bundler setups that only read `main`/`module` as CJS are no longer supported. This is a
  **breaking change** and should be released as a major version.
- Relative imports in `src/` now carry explicit `.js` extensions and JSON imports carry `with { type: 'json' }`, so
  the published `.d.ts` files resolve for consumers using `moduleResolution: NodeNext` as well as `Bundler`.
  This was checked by installing the packed tarball into consumer projects for both ESM and CJS.
- The bundle uses modern syntax (`async`, `?.`, `??`) and is no longer down-levelled to ES2016.
- `.d.ts` files for tests are no longer published. Type declarations only differ in quote style.

Things we gave up:

- The `simple-import-sort` rule and the ESLint `strict`/`stylistic` presets. oxlint runs its default rules plus the type-aware ones.
- Coverage numbers aren't comparable with the old Vitest/v8 figures.

---

The original evaluation follows, for reference.

## TL;DR

**Original recommendation: use Bun as an optional local dev tool, keep Node in CI and for releases.**
A full switch is possible and mostly painless, but the gains for this repo are small
(installs and CI already take seconds), and the package is consumed by Node users, so Node
has to stay in the loop anyway. The cheapest big win (no `tsc` step for the data script) can
also be had on Node with a one-line change.

## What this project uses Node for

Everything runs at dev/build time; the published package (`dist/index.cjs`, `dist/index.mjs`)
has no runtime dependency on Node or Bun.

| Area            | Current tool                                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| Package manager | npm + `package-lock.json`                                                                                            |
| Data generation | `tsc` compiles `scripts/` to JS, then `node scripts/calendarToJson/calendarToJson.js` turns YAML into JSON + loaders |
| Tests           | Vitest 4 + `@vitest/coverage-v8` (25 files, 145 tests)                                                               |
| Lint / format   | ESLint 9, Prettier                                                                                                   |
| Bundling        | esbuild (ESM es2020 + CJS es2016), `tsc` for `.d.ts`                                                                 |
| CI / release    | GitHub Actions with `setup-node`, `npm ci`, `npx semantic-release` (npm provenance via OIDC)                         |

## Measured in this repo

Run on a clean checkout in a Linux cloud container. Times are wall-clock and indicative only.

| Task                      | Node / npm             | Bun                                            | Notes                                                                     |
| ------------------------- | ---------------------- | ---------------------------------------------- | ------------------------------------------------------------------------- |
| Install, cold cache       | 2.9 s (`npm ci`)       | 3.3 s                                          | Both dominated by network on first run                                    |
| Install, warm cache       | 1.8 s                  | **0.02 s**                                     | Bun's global cache + hardlinks                                            |
| Data generation           | 1.2 s (`tsc` + `node`) | **0.17 s** (`bun scripts/…/calendarToJson.ts`) | Bun runs the TS directly. Output is byte-identical                        |
| Tests, Vitest             | 3.1 s                  | 3.1 s (`bun --bun vitest`)                     | No gain: Vitest itself is the bottleneck                                  |
| Tests, native `bun test`  | n/a                    | **0.13 s**                                     | All 145 tests pass **with no changes**; Bun maps `import … from 'vitest'` |
| Lint                      | works                  | works (`bun run lint`)                         | Same tools underneath                                                     |
| Build (`esbuild` + `tsc`) | works                  | works (`bun run build`)                        | Same tools underneath                                                     |

**Compatibility:** nothing broke. The tests only use `describe`/`it`/`test`/`expect` (no `vi.mock`,
fake timers, etc.), so they are the easy case for `bun test`.

## Pros of switching

1. **Much faster inner loop.** `bun test` takes ~0.1 s against ~3 s for Vitest, and data generation is ~7× faster.
   Watch mode (`bun test --watch`) feels instant.
2. **TypeScript runs directly.** Could drop `scripts/tsconfig.json`, the `scripts:build`/`scripts:dev`
   steps and the compiled `.js` artifacts in `scripts/`.
3. **Fewer devDependencies, if you go native.** `bun test` could replace `vitest` + `@vitest/coverage-v8` +
   `vite.config.ts`. `bun build` could in principle replace esbuild.
4. **Fast installs** on warm caches (local and CI with caching).
5. **One binary** for runtime, package manager, test runner and bundler.
6. **Low migration risk here.** It is a small library with no native addons, no server code and plain tests.

## Cons / risks

1. **Your users run Node.** The package is published to npm and loaded by Node (and bundlers). Tests that only run
   on Bun no longer prove the package works on Node, so CI should keep a Node job.
2. **Coverage numbers change.** `bun test --coverage` reported **91.6 %** lines against Vitest/v8's **52.1 %** on the same
   tests, because the two tools count files differently (Bun only counts files the tests load). That is not
   a real improvement. Any thresholds or badges would need to be redefined.
3. **Release pipeline stays on npm.** `semantic-release` + `@semantic-release/npm` call the `npm` CLI, and npm
   provenance/OIDC publishing is built around it. Release would keep `setup-node` and keep `package-lock.json` or
   `npm install` there, so you would maintain two lockfiles or two toolchains.
4. **Lockfile churn.** `bun.lock` replaces `package-lock.json`. Renovate/Dependabot support exists but differs from npm.
   Contributors need Bun installed (`CONTRIBUTING.md`, `.nvmrc` → `.bun-version`/`packageManager`).
5. **Two test runners if you only half-switch.** Keeping Vitest for CI and `bun test` locally can drift. Future use of
   `vi.mock`, snapshot formats or Vite-specific config may behave differently under `bun test`.
6. **`bun build` ≠ esbuild.** It has no direct equivalent of `--target=es2016` down-levelling for the CJS
   build, and no `--analyze`. Keep esbuild for the published bundles.
7. **Small absolute gains.** CI is already only seconds per step. Most of the time goes to checkout, setup and lint
   (ESLint is no faster under Bun), so the saved minutes are negligible.

## The alternative: stay on Node and take the cheap win

Most of the developer-experience win is running TS without a compile step, and Node can now do that too:

- Node 22.6+ (`--experimental-strip-types`) and Node 23.6+/24 (on by default) run `.ts` files directly.
- Tried it on `scripts/calendarToJson/calendarToJson.ts`: it **fails on one line**,
  `constructor(public opts = {}) {}` (parameter properties are not "strip-only" syntax).
  Rewriting it as a normal field assignment would let you delete the `tsc` step for scripts and keep the rest on Node.
- Bumping `.nvmrc` to Node 24 LTS makes this need no flag.

## TypeScript 7 (latest) — applies whichever runtime you pick

Requirement: use the latest TypeScript, which is **7.0.2**, the native (Go) compiler. The repo is on 5.9.3 today.
The runtime choice doesn't change this. Bun and Node's type stripping only remove types, so `tsc` is still what
type-checks and emits `.d.ts`. I tested the upgrade in a scratch copy and it works on both Node and Bun, with these points:

1. **typescript-eslint does not support TS 7 yet.** Its latest version, 8.76.0, declares `typescript >=4.8.4 <6.1.0` and throws
   `typescript-eslint does not support TS 7.0` on load. TS 7 has no JS API for it to use. The workaround is to run them side by side:
   `require("typescript")` resolves to the TS 6 API for ESLint, and the build calls the TS 7 compiler explicitly:

   ```jsonc
   // package.json (devDependencies)
   "typescript": "npm:@typescript/typescript6@^6.0.2",   // TS 6 API for typescript-eslint (+ `tsc6` bin)
   "typescript7": "npm:typescript@^7.0.2",               // TS 7 compiler
   // scripts
   "build:declarations": "node node_modules/typescript7/bin/tsc",
   "scripts:build": "node node_modules/typescript7/bin/tsc --build scripts/tsconfig.json",
   ```

   `npx tsc` still resolves to TS 6 because of a bin-name clash, so the scripts call TS 7 by path. Once
   typescript-eslint supports TS 7 (tracked in typescript-eslint#10940), go back to a plain `"typescript": "^7"`.

2. **Removed compiler options broke `scripts/tsconfig.json`.** `moduleResolution: "node"` (node10) and `baseUrl` are gone.
   I replaced them with `"module": "nodenext"` (still emits CommonJS here, so `__dirname` keeps working), `"target": "es2022"`
   and `"types": ["node"]`.
3. **`@types/*` are no longer included automatically.** Both tsconfigs need `"types": ["node"]`, because the scripts and
   `getNamesByMonth.test.ts` use `fs`, `path` and `__dirname`.
4. **Root `tsconfig.json` needs `"rootDir": "src"` set explicitly.** Otherwise the build fails with TS5011.
5. **Output:** the `.d.ts` files are identical apart from quote style (`'lang' | 'sex'` instead of `"lang" | "sex"`). That is cosmetic.
6. **Speed:** type-checking and declaration emit take about **0.6 s on TS 7 against 2.4 s on TS 6**.
7. **Result:** `build`, `lint` and `test` pass (145/145) on Node with npm and on Bun with `bun install`/`bun test`.
   Coverage is unchanged.

This upgrade is separate from the runtime switch and can land first.

## Suggested options

| Option                                                                                              | Effort   | Gain                           | Risk                                                         |
| --------------------------------------------------------------------------------------------------- | -------- | ------------------------------ | ------------------------------------------------------------ |
| **A. Stay on Node; enable native TS for scripts** (fix the constructor, Node 24)                    | Very low | Removes `tsc` step for scripts | Very low                                                     |
| **B. Bun for local dev only** (`bun install`, `bun test --watch`); CI/release unchanged on Node+npm | Low      | Fast local feedback            | Two lockfiles unless you ignore `bun.lock`; runner drift     |
| **C. Bun in CI for install/test, Node job kept for compatibility + release**                        | Medium   | Slightly faster CI             | Two toolchains in CI, coverage redefinition                  |
| **D. Full switch** (bun.lock, `bun test`, drop Vitest)                                              | Medium   | Simplest dev stack             | Node compatibility no longer tested; release still needs npm |

**Upgrade to TS 7 first (see above), then pick A. Add B if you want faster local tests.** C/D only pay off if the test suite or the
build grows a lot heavier than today.

## If you do switch (checklist)

- [ ] Add `"packageManager": "bun@1.4.x"` and replace `.nvmrc` with `.bun-version` (or keep both).
- [ ] `bun install` → commit `bun.lock`, delete `package-lock.json` (or keep it for release only).
- [ ] Scripts: `"build:data": "bun scripts/calendarToJson/calendarToJson.ts"`, drop `scripts:build`/`scripts:dev` and `prebuild:data`.
- [ ] Tests: `"test": "bun test --coverage"`; set `coverageThreshold` in `bunfig.toml`; remove `vitest`, `@vitest/coverage-v8`, `vite.config.ts`.
- [ ] Replace `__dirname` in tests/scripts with `import.meta.dir` only if you go ESM (it works as-is today).
- [ ] CI (`integrate.yml`): `oven-sh/setup-bun@v2` + `bun install --frozen-lockfile`; **keep** a Node job that builds and smoke-tests `dist/` with `node`.
- [ ] Release (`release.yml`): keep `setup-node` for `semantic-release` / npm publish with provenance.
- [ ] Update `CONTRIBUTING.md` and `README.md` dev instructions.
