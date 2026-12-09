import { c2888 } from './C2888.ts';

const LABELS = ['archive project path', 'child parent', 'cover request', 'filter', 'item index', 'warning input report', 'dashboard log code', 'message', 'description duration'];

/** Input chart caption. */
export function c2937(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2888(label);
}
