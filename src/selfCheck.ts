import type { ViewRoute } from './base/defineView.ts';
import { SAMPLES } from './samples.ts';
import { InvalidSearchParamsError } from './schema/utils.ts';

/**
 * Validates the sample searches of every route and prints one line per result, then a digest of all lines. All
 * branches print the same lines, so equal digests show that the schemas of the branches behave the same.
 */
export function runSelfCheck(routes: readonly ViewRoute[]): void {
	const lines: string[] = [];
	// The fallback samples make the validator warn about each replaced value.
	let warnings = 0;
	console.warn = () => warnings++;
	for (const route of routes) {
		lines.push(`${route.path} defaults ${canonical(route.getDefaults(SAMPLES[route.path]?.minimal ?? {}))}`);
		lines.push(`${route.path} keys ${[...route.searchKeys].sort().join(',')} snapshot=${route.providesSnapshot}`);
		for (const [name, search] of Object.entries(SAMPLES[route.path] ?? {})) {
			let result: string;
			try {
				result = canonical(route.validateSearch(search));
			} catch (error) {
				result = error instanceof InvalidSearchParamsError ? 'rejected' : `threw ${String(error)}`;
			}
			lines.push(`${route.path} ${name} ${result}`);
		}
	}
	const nodeProcess = (globalThis as { process?: { argv: string[] } }).process;
	if (nodeProcess?.argv.includes('--verbose')) {
		console.log(lines.join('\n'));
	}
	console.log(
		`self-check: ${routes.length} routes, ${lines.length} results, ${warnings} replaced values, digest ${digest(lines.join('\n'))}`
	);
}

/** @return The value as JSON with sorted object keys and without class names. */
function canonical(value: unknown): string {
	return JSON.stringify(sortKeys(value));
}

function sortKeys(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map(sortKeys);
	}
	if (value !== null && typeof value === 'object') {
		const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b));
		return Object.fromEntries(entries.map(([key, entry]) => [key, sortKeys(entry)]));
	}
	return value;
}

/** @return The 32-bit FNV-1a hash of the text, as hex. */
function digest(text: string): string {
	let hash = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		hash ^= text.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(16).padStart(8, '0');
}
