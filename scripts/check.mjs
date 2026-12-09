// Runs the self-check of the last build: validates the sample searches of every route with the built entry chunk.
//
// Usage: node scripts/check.mjs [--verbose]   (--verbose prints every result, for a diff between branches)
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(import.meta.dirname, '..', 'dist');
const entry = /<script[^>]+src="\/assets\/([^"]+\.js)"/.exec(readFileSync(join(dist, 'index.html'), 'utf8'))[1];
const result = spawnSync(process.execPath, [join(dist, 'assets', entry), ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(result.status ?? 1);
