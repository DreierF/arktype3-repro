# arktype 3: bundle size and build time reproduction

This repository reproduces what we measured when we updated the search parameter schemas of our web app from
arktype 2.2 to arktype 3:

- **arktype 3 at runtime** adds about 70 KB gzip to the entry chunk. The library grows from 46 KB to 117 KB gzip.
- **arktype 3 with `@ark/aot` standalone precompilation** ships 7 KB of runtime. The generated validators are much
  larger than the schema definitions they replace, so the entry chunk still grows against arktype 2.2. A cold
  `vite build` takes 33–35 s instead of about 1 s. The `smallest` preset of `@ark/aot` changes neither result much.
- **valibot** makes the entry chunk 44 KB gzip smaller than arktype 2.2, at the same build time.

The app is a Vite app with 135 view routes. Each route validates its URL search parameters with a schema. The schemas
have the structure of the ones in our app: shared fragments composed into many routes, enum-keyed bitsets, enum values
with defaults, and morphs. All names in this repository are made up. Each branch implements the same schemas with a
different library or setup. A self-check validates the same sample searches with every route and prints a digest of
the results. All five branches print the same digest, `03fc2c10`, so their schemas behave the same.

## Branches

| Branch | Based on | Schemas | What the branch changes |
|---|---|---|---|
| `main` | | arktype 2.2.10, at runtime | The baseline. |
| `arktype-3` | `main` | arktype 3.0.6, at runtime | The version bump and the two type fixes that arktype 3 needs. |
| `arktype-3-aot` | `arktype-3` | arktype 3.0.6, precompiled by `@ark/aot` 3.0.6 (standalone) | The Vite plugin, `ark.json` and the source changes that the precompiler needs. |
| `arktype-3-aot-smallest` | `arktype-3-aot` | as `arktype-3-aot`, with `preset: "smallest"` | `ark.json` only. |
| `valibot` | `main` | valibot 1.5.0 | Every schema, rewritten with valibot. |

Each branch adds one commit to the branch it is based on. `git diff arktype-3 arktype-3-aot` shows what
precompilation needed:

- The enum helpers take literal name lists (`src/schema/EnumNames.ts`). The precompiler cannot read the static
  members of an enum class, such as `EventKind.values`.
- The snapshot default is a thunk. The precompiler rejects the method reference `SnapshotRef.createLatest`.
- The introspection in `src/schema/utils.ts` reads the baked `json` member, because a standalone validator has no
  `props` or `pick`. Computing the defaults now needs the required parameters, so `defineView` exposes
  `getDefaults(search)` instead of `defaults`.
- `ark.json` sets `optimize: "size"`, `prune: false` and the `members` that the code reads.

In `@ark/aot` 3.0.6, `preset: "smallest"` sets `optimize: "size"` and `lazy: false`. On `arktype-3-aot-smallest`, it
replaces `optimize: "size"`, so the branch differs from `arktype-3-aot` only in `lazy: false`. The branch keeps the
explicit `members`: in our app with 3.0.1, `preset: "smallest"` with the default members made the entry chunk
19.5 KB gzip larger and the cold build took 311 s.

## Results

| Branch | Entry gzip | vs `main` | Library gzip | Schemas gzip | `vite build` cold | `vite build` warm | `tsc` |
|---|---:|---:|---:|---:|---:|---:|---:|
| `main` | 445.4 KB | | 45.7 KB | 18.4 KB | 1.1–1.2 s | 1.1 s | 1.2 s |
| `arktype-3` | 516.8 KB | +71.4 KB | 117.0 KB | 17.7 KB | 1.2–1.4 s | 1.1 s | 1.0 s |
| `arktype-3-aot` | 463.3 KB | +18.0 KB | 7.3 KB | 74.9 KB | 32.8–34.9 s | 3.5–3.6 s | 0.8 s |
| `arktype-3-aot-smallest` | 462.4 KB | +17.0 KB | 7.3 KB | 74.1 KB | 33.0–34.7 s | 3.3–3.4 s | 1.0 s |
| `valibot` | 401.0 KB | −44.4 KB | 1.9 KB | 18.3 KB | 1.0–1.1 s | 1.0–2.2 s | 0.8 s |

- The sizes are those of the entry chunk, which holds the router and every search schema. Gzip uses level 9.
- *Library* is what the entry chunk saves when the code that its source map attributes to `arktype`, `@ark/*` or
  `valibot` is cut out.
- *Schemas* is the same for `src/schema/`, `src/routes/` and the code without a source mapping.
  The validators that `@ark/aot` generates have no source mapping, so they count here.
  On the other branches, about 6 KB gzip of this column is bundler glue.
- Each branch had three cold builds and two warm builds.
  A cold build first deletes `dist/` and `node_modules/.cache/`, which holds the answer cache of `@ark/aot`.
  A warm build keeps that cache from the build before.
- Measured with `node scripts/compare.mjs --cold 3 --warm 2` on an Apple M5 Pro with macOS 27.2, Node 26.14.0,
  Vite 8.4.0 (Rolldown 1.3.4) and TypeScript 7.0.2.

### Compared with our app

| | Entry gzip | vs arktype 2.2 | Library gzip | `vite build` |
|---|---:|---:|---:|---:|
| arktype 2.2.10 | 687 KB | | 46.0 KB | 4.9 s |
| arktype 3.0.1 | 757 KB | +70 KB | 114.8 KB | 5 s |
| arktype 3.0.1 with `@ark/aot` 3.0.1 standalone | 698 KB | +11 KB | 7.5 KB | 60–79 s cold, 9–11 s warm |
| the same with `preset: "smallest"` | 696 KB | +9 KB | not measured | 61 s cold (one build) |
| valibot 1.5.0 | 643.7 KB | −43.3 KB | 2.4 KB | 5.2 s |

Our app has about 4,200 source files, and its build has 14,049 modules. Its entry chunk holds much more code than
the schemas, so its absolute sizes are larger than the ones of this repository. The differences between the branches
have the same sign and the same order of magnitude.

We measured our app with arktype and `@ark/aot` 3.0.1. In this repository, the entry chunks of 3.0.1 and 3.0.6 differ
by less than 4 KB gzip on each branch.

### What the numbers show

- **arktype 3 at runtime.** The library grows from 45.7 KB to 117.0 KB gzip. The schema definitions cost the same,
  and the build takes as long as before.
- **`@ark/aot` standalone, size.** The runtime costs 7.3 KB gzip. The generated validators cost 74.9 KB gzip,
  against 18.4 KB for the schema definitions on `main`.
  - Each object schema becomes a validator of its own, with a check, an error traversal, the defaults and the baked
    `json`.
  - A validator inlines every fragment that it composes, instead of referencing the fragment's validator.
    `includeDrafts`, a key of the snapshot reference, occurs 74 times in the entry chunk, against 4 times on the
    branches without `@ark/aot`. `review-note`, a key of the item filter, occurs 87 times, against once.
  - gzip finds a repeated string only within the last 32 KB. The route modules are spread over the entry chunk, so
    most copies cost almost their full size.
- **`preset: "smallest"`.** The entry chunk is 0.9 KB gzip smaller than on `arktype-3-aot`, and the build takes as
  long. The validators still inline every fragment, with the same 74 and 87 copies.
- **`@ark/aot` standalone, build time.** A cold build takes 33–35 s, against about 1 s without the plugin. A warm build
  takes 3.5 s. The answer cache in `node_modules/.cache/ark` is keyed by the settings, so a change to `ark.json`
  makes the next build cold. A CI job without a restored `node_modules/.cache` always builds cold. The next section
  shows the cause.
- **valibot.** The library costs 1.9 KB gzip. A route schema spreads the `entries` of the fragments it composes, so it
  references the fragments' schemas instead of copying them.
- **Type checking** takes about 1 s on every branch and does not change.

## Why the cold build of `arktype-3-aot` is slow

For each input of a precompiled site that is an imported binding, `@ark/aot` calls `isOnCycle(module)` in
`out/precompile.js`.

- `isOnCycle` runs `textClosureOf` over the whole text-import closure of the module. Dynamic imports count.
- It reads every file it reaches with `graph.host.readFile` and scans the file for imports.
- `onCycleById` caches only the result per module. Each route module that composes an imported fragment reads the
  whole app again.
- The driver's `host.readFile` in `out/driver.js` reads the file from disk on every call. It already holds the
  source in `sources[file]`.

The cold build time therefore grows with the size of the app.
`node scripts/generate-app.mjs <components>` changes the size of the app. On `arktype-3-aot`, single cold builds with
750 components (2,290 source files) took 20.7 s, with 1,500 (3,020 files) 29.9 s and with 3,000 (4,526 files) 41.3 s.
Without the plugin, these builds took 1.1–2.0 s.
Each of these builds ran right after the generator rewrote the app. On our machine, the first build after a rewrite is
slower. So the build with 3,000 components took 41.3 s here, against 33–35 s in the results table.

Two small patches against `@ark/aot` 3.0.6 bring the cold build of this repository from 32.6–35.1 s to 6.4–7.7 s.
We ran four cold builds without and four with the patches, and left out the first build of each run.
The output in `dist/` stays byte-identical, and the self-check prints the same digest.
In our app, the same patches against 3.0.1 brought the cold build from 60–79 s to 12.3–12.8 s.

The first patch caches the text imports of each file across `isOnCycle` calls. `forget` clears the cache together
with `onCycleById`:

```diff
--- a/out/precompile.js
+++ b/out/precompile.js
@@ -233,4 +233,5 @@
     // whether a module's text imports reach it again, as its source had it
     onCycleById = Object.create(null);
+    textImportsById = Object.create(null);
     exportsArkByModule = new WeakMap();
     analysesByModule = new WeakMap();
@@ -1945,4 +1946,5 @@
             this.componentsById = Object.create(null);
             this.onCycleById = Object.create(null);
+            this.textImportsById = Object.create(null);
             this.loadedBeforeConfigure = undefined;
         }
@@ -2093,5 +2095,7 @@
         let isOnCycle = false;
         this.textClosureOf(module.id, id => {
-            const imports = this.textImportsOf(id === module.id ? module.source : (this.graph.host.readFile(id) ?? ""), id);
+            const imports = id === module.id ?
+                this.textImportsOf(module.source, id)
+                : (this.textImportsById[id] ??= this.textImportsOf(this.graph.host.readFile(id) ?? "", id));
             isOnCycle ||= imports.includes(module.id);
             return imports;
```

The second patch returns the held source while the mtime of the file is unchanged:

```diff
--- a/out/driver.js
+++ b/out/driver.js
@@ -451,4 +451,6 @@
             // before reading, so a write meanwhile counts as a change
             readTimes[file] ??= mtimeOf(file);
+            if (file in sources && mtimeOf(file) === readTimes[file])
+                return sources[file];
             const source = tracked.host.readFile(file);
             if (!(file in sources)) {
```

## Structure

```
src/
  schema/             the shared schema fragments and their helpers, written by hand
    utils.ts            getDefaults, getSchemaKeys and withDefaultFallback, which every route uses
    Enum.ts             enumType and enumBitSetType, which build schemas from enum classes
  routes/             one module per view route, generated from scripts/route-spec.mjs
  base/defineView.ts  turns the options of a route into the route: its validator, defaults and keys
  router.ts           imports every route module, like a generated route tree
  enums/              enum classes in the shape of generated enums
  custom-types/       the class and the parsers that the morphs use
  loaders/            one module of route-specific code per route
  app/                a generated component graph, one lazily loaded view per route and the app shell
  main.ts             renders the route of the current URL, or runs the self-check in Node
  selfCheck.ts        validates the sample searches of src/samples.ts with every route
scripts/
  route-spec.mjs        the routes: the fragments each one composes and the parameters it declares
  generate-routes.mjs   writes src/routes/ for the schema library of the branch
  generate-app.mjs      writes src/app/, src/loaders/, src/enums/, src/router.ts and src/samples.ts
  measure.mjs           measures the build times and bundle sizes of one checkout
  compare.mjs           measures every branch in a worktree under .worktrees/ and prints the table above
  check.mjs             runs the self-check of the last build
```

Only `src/schema/`, `src/routes/`, `src/base/`, `src/selfCheck.ts`, the build configuration and
`scripts/generate-routes.mjs` differ between the branches.

### The schemas

The route table in `scripts/route-spec.mjs` has the structure of the 135 view routes of our app:

- 49 routes compose shared fragments with `.and()`, and 23 of them compose more than one.
  The other 86 routes declare one to thirteen parameters of their own.
- `SNAPSHOT_SCHEMA` holds the snapshot reference. This morph takes a string, a number, `null` or an object and pipes
  it into a class instance. The diff, measure table and item list fragments contain the snapshot reference as well.
  47 route schemas contain it.
- The item filter has 14 parameters. One of them is an enum with 8 entries. 12 route schemas contain the filter.
- `enumBitSetType` builds one boolean parameter per entry of an enum class, so the enum entries are the object keys.
  The event filter, the task filter and the run result filter use it. 9 route schemas contain one of them.
- `enumType` builds the union of the entry names of an enum class at runtime and adds a default.
- Other morphs parse a time point, a row range and an id.
- `defineView` reads the defaults and keys of every route schema. `withDefaultFallback` replaces invalid values with
  their defaults, as our router integration does.

### The rest of the app

`src/app/` and `src/loaders/` are generated filler. They stand in for the rest of an app, which matters in two ways:

- **Build time.** `@ark/aot` walks the import closure of each module with a site that composes an imported Type, as
  the previous section describes. In a real app, a route module reaches most of the app. Here, every route reaches
  all 3,000 components through the app shell, whose navigation menu lazily imports every view.
- **Compression.** In the entry chunk of our app, the route modules are spread over 1.2 MB, so the copies of a shared
  fragment are far apart. Each route here imports a loader with 2 KB to 20 KB of code of its own. The loaders space
  the route modules in the same way.

## Running it

```sh
pnpm install
pnpm build      # vite build into dist/
pnpm check      # validates the sample searches with the build in dist/ and prints the digest
pnpm measure    # measures the build times and bundle sizes of this checkout
pnpm compare    # measures every branch, each in a worktree under .worktrees/, and prints the table above
```

`node scripts/compare.mjs --cold 3 --warm 2` sets the number of cold and warm builds per branch.
`node scripts/check.mjs --verbose` prints every validation result, so that two branches can be diffed.
