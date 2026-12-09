// Measures every branch of the reproduction with scripts/measure.mjs and prints a Markdown table.
// Each branch is checked out as a worktree in .worktrees/<branch> and installed with its own lockfile.
//
// Usage: node scripts/compare.mjs [--cold <runs>] [--warm <runs>] [branch...]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
const option = (name, fallback) => {
	const index = args.indexOf(`--${name}`);
	if (index < 0) return fallback;
	const [value] = args.splice(index, 2).slice(1);
	return value;
};
const coldRuns = option('cold', '2');
const warmRuns = option('warm', '1');
const branches = args.length ? args : ['main', 'arktype-3', 'arktype-3-aot', 'arktype-3-aot-smallest', 'valibot'];

const pnpm = process.env.PNPM ?? 'pnpm';
mkdirSync(join(root, 'results'), { recursive: true });
const results = [];
for (const branch of branches) {
	const worktree = join(root, '.worktrees', branch);
	if (existsSync(worktree)) {
		execFileSync('git', ['checkout', '--detach', branch], { cwd: worktree, stdio: 'inherit' });
	} else {
		execFileSync('git', ['worktree', 'add', '--detach', worktree, branch], { cwd: root, stdio: 'inherit' });
	}
	execFileSync(pnpm, ['install', '--frozen-lockfile'], { cwd: worktree, stdio: 'inherit' });
	const json = join(root, 'results', `${branch}.json`);
	execFileSync(
		process.execPath,
		[join(root, 'scripts', 'measure.mjs'), '--dir', worktree, '--label', branch, '--cold', coldRuns, '--warm', warmRuns, '--json', json],
		{ stdio: 'inherit' }
	);
	results.push(JSON.parse(readFileSync(json, 'utf8')));
}

const kb = bytes => (bytes / 1024).toFixed(1);
const delta = (value, base) => {
	const difference = (value - base) / 1024;
	return `${difference >= 0 ? '+' : ''}${difference.toFixed(1)}`;
};
const seconds = list => list.map(value => value.toFixed(1)).join(' / ');
const base = results[0];
console.log(`
| Branch | Entry gzip (KB) | vs ${base.label} | Library gzip (KB) | Schemas gzip (KB) | vite build cold (s) | vite build warm (s) | tsc (s) | Self-check digest |
|---|---:|---:|---:|---:|---:|---:|---:|---|
${results
	.map(
		result =>
			`| ${result.label} | ${kb(result.entry.gzip)} | ${delta(result.entry.gzip, base.entry.gzip)} | ${kb(result.library.gzip)} | ${kb(result.schemas.gzip)} | ${seconds(result.coldBuildSeconds)} | ${seconds(result.warmBuildSeconds)} | ${result.typecheckSeconds.toFixed(1)} | ${/digest (\w+)/.exec(result.selfCheck)?.[1]} |`
	)
	.join('\n')}
`);
