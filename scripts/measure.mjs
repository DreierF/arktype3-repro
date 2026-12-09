// Measures the build time and the bundle size of one checkout.
//
// Usage: node scripts/measure.mjs [--dir <checkout>] [--label <name>] [--cold <runs>] [--warm <runs>] [--json <file>]
//
// - A cold build deletes dist/ and node_modules/.cache first, which holds the answer cache of @ark/aot.
// - A warm build keeps node_modules/.cache from the build before.
// - Sizes are those of the last build, with gzip at level 9, as a server would precompress them.
// - "library" is what the entry chunk saves, compressed, when the code that its source map attributes to the schema
//   library is cut out. "schemas" is the same for src/schema and src/routes plus the code without a source mapping,
//   which holds what @ark/aot generates.
// - The self-check runs the built entry chunk in Node and prints a digest of all validation results.
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const args = process.argv.slice(2);
const option = (name, fallback) => {
	const index = args.indexOf(`--${name}`);
	return index < 0 ? fallback : args[index + 1];
};
const dir = resolve(option('dir', join(import.meta.dirname, '..')));
const label = option('label', dir);
const coldRuns = Number(option('cold', 2));
const warmRuns = Number(option('warm', 1));
const jsonOut = option('json', undefined);

const LIBRARY_SOURCES = /node_modules\/(\.pnpm\/[^/]+\/node_modules\/)?(arktype|@ark|valibot)\//;
const SCHEMA_SOURCES = /(^|\/)src\/(schema|routes)\//;

function run(command, commandArgs) {
	const start = performance.now();
	const result = spawnSync(command, commandArgs, { cwd: dir, encoding: 'utf8' });
	const seconds = (performance.now() - start) / 1000;
	if (result.status !== 0) {
		throw new Error(`${command} ${commandArgs.join(' ')} failed in ${dir}:\n${result.stdout}\n${result.stderr}`);
	}
	return { seconds, stdout: result.stdout };
}

function build() {
	return run(process.execPath, [join(dir, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--logLevel', 'error']).seconds;
}

const gzip = text => gzipSync(text, { level: 9 }).length;
const sizes = text => ({ raw: Buffer.byteLength(text), gzip: gzip(text) });

/** @return The base64 VLQ values of one source map segment. */
function decodeSegment(segment) {
	const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
	const values = [];
	let value = 0;
	let shift = 0;
	for (const char of segment) {
		const digit = alphabet.indexOf(char);
		value += (digit & 31) << shift;
		if (digit & 32) {
			shift += 5;
		} else {
			values.push(value & 1 ? -(value >>> 1) : value >>> 1);
			value = 0;
			shift = 0;
		}
	}
	return values;
}

/** @return The chunk without the code that the source map attributes to a source that `isCut` accepts. */
function cutSources(code, map, isCut, cutUnmapped) {
	const codeLines = code.split('\n');
	const mappingLines = map.mappings.split(';');
	let source = 0;
	let cutBytes = 0;
	const kept = [];
	for (let line = 0; line < codeLines.length; line++) {
		const segments = [];
		let column = 0;
		for (const segment of (mappingLines[line] ?? '').split(',')) {
			if (!segment) continue;
			const values = decodeSegment(segment);
			column += values[0];
			if (values.length > 1) {
				source += values[1];
				segments.push([column, source]);
			} else {
				segments.push([column, -1]);
			}
		}
		if (!segments.length || segments[0][0] > 0) segments.unshift([0, -1]);
		let keptLine = '';
		for (let i = 0; i < segments.length; i++) {
			const [start, sourceIndex] = segments[i];
			const end = i + 1 < segments.length ? segments[i + 1][0] : codeLines[line].length;
			const cut = sourceIndex >= 0 ? isCut(map.sources[sourceIndex]) : cutUnmapped;
			if (cut) cutBytes += end - start;
			else keptLine += codeLines[line].slice(start, end);
		}
		kept.push(keptLine);
	}
	return { code: kept.join('\n'), cutBytes };
}

function marginal(code, map, isCut, cutUnmapped) {
	const { code: rest, cutBytes } = cutSources(code, map, isCut, cutUnmapped);
	return { raw: cutBytes, gzip: gzip(code) - gzip(rest) };
}

const cold = [];
for (let i = 0; i < coldRuns; i++) {
	rmSync(join(dir, 'dist'), { recursive: true, force: true });
	rmSync(join(dir, 'node_modules', '.cache'), { recursive: true, force: true });
	rmSync(join(dir, 'node_modules', '.vite'), { recursive: true, force: true });
	cold.push(build());
	console.error(`${label}: cold build ${cold.at(-1).toFixed(1)} s`);
}
const warm = [];
for (let i = 0; i < warmRuns; i++) {
	rmSync(join(dir, 'dist'), { recursive: true, force: true });
	warm.push(build());
	console.error(`${label}: warm build ${warm.at(-1).toFixed(1)} s`);
}

const assets = join(dir, 'dist', 'assets');
const entryName = /<script[^>]+src="\/assets\/([^"]+\.js)"/.exec(readFileSync(join(dir, 'dist', 'index.html'), 'utf8'))[1];
const entryCode = readFileSync(join(assets, entryName), 'utf8');
const entryMap = JSON.parse(readFileSync(join(assets, `${entryName}.map`), 'utf8'));
const allCode = readdirSync(assets)
	.filter(file => file.endsWith('.js'))
	.sort()
	.map(file => readFileSync(join(assets, file), 'utf8'));
const allSizes = allCode.map(sizes).reduce((sum, size) => ({
	raw: sum.raw + size.raw,
	gzip: sum.gzip + size.gzip
}));

const selfCheck = run(process.execPath, [join(assets, entryName)]).stdout.trim();
const typecheck = run(process.execPath, [join(dir, 'node_modules', 'typescript', 'bin', 'tsc'), '-p', '.']).seconds;

const result = {
	label,
	coldBuildSeconds: cold,
	warmBuildSeconds: warm,
	typecheckSeconds: typecheck,
	entry: sizes(entryCode),
	allJs: allSizes,
	chunks: allCode.length,
	library: marginal(entryCode, entryMap, source => LIBRARY_SOURCES.test(source), false),
	schemas: marginal(entryCode, entryMap, source => SCHEMA_SOURCES.test(source), true),
	selfCheck
};

const kb = bytes => `${(bytes / 1024).toFixed(1)} KB`;
const seconds = list => list.map(value => `${value.toFixed(1)} s`).join(', ');
console.log(`${label}
  vite build cold:  ${seconds(cold)}
  vite build warm:  ${seconds(warm)}
  tsc:              ${typecheck.toFixed(1)} s
  entry chunk:      ${kb(result.entry.raw)} raw, ${kb(result.entry.gzip)} gzip
  all JS:           ${kb(allSizes.raw)} raw, ${kb(allSizes.gzip)} gzip (${allCode.length} chunks)
  library:          ${kb(result.library.raw)} raw, ${kb(result.library.gzip)} gzip
  schemas:          ${kb(result.schemas.raw)} raw, ${kb(result.schemas.gzip)} gzip
  ${selfCheck}`);
if (jsonOut) {
	writeFileSync(jsonOut, JSON.stringify(result, null, '\t') + '\n');
}
