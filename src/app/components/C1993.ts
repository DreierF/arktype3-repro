import { c1948 } from './C1948.ts';

const LABELS = ['hidden exterior value', 'duration test', 'model', 'content session setting', 'folder rule', 'unit dashboard', 'table', 'meter'];

/** Parent category error cache mode. */
export function c1993(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1948(result);
}
