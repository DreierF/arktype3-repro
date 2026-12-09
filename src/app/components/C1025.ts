import { c0875 } from './C0875.ts';
import { c0936 } from './C0936.ts';
import { c0894 } from './C0894.ts';

const LABELS = ['task', 'category summary', 'reason request severity', 'spark layout collapse', 'column warning line', 'branch mode', 'release column format', 'trend', 'rating sort'];

/** Expand name file title. */
export function c1025(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0875(input) + c0936(label) + c0894(input);
}
