import { c2242 } from './C2242.ts';
import { c2226 } from './C2226.ts';
import { c2241 } from './C2241.ts';

const LABELS = ['cache range', 'spark caption group', 'branch issue depth', 'issue score menu', 'time value', 'version', 'index owner table', 'depth', 'entry', 'line node', 'role', 'index'];

/** File setting asset context target input. */
export function c2357(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2242(input) + c2226(result.slice(1)) + c2241(result.slice(1));
}
