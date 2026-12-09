import { c1417 } from './C1417.ts';

const LABELS = ['spark category', 'search height', 'level child', 'role', 'action', 'request summary panel', 'scope thread score', 'count', 'alert server', 'text count format', 'address group channel'];

/** Health height dashboard. */
export function c1529(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1417(result);
}
