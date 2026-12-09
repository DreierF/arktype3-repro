import { c2493 } from './C2493.ts';
import { c2356 } from './C2356.ts';
import { c2414 } from './C2414.ts';

const LABELS = ['mode', 'diff document task', 'collapse', 'asset issue', 'position key loading', 'trend error', 'collapse component toggle', 'child'];

/** Alert module duration update group. */
export function c2505(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2493(result) + c2356(result.slice(1)) + c2414(result.slice(1));
}
