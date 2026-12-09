import { c1379 } from './C1379.ts';

const LABELS = ['check bundle caption', 'toggle', 'component origin', 'condition field'];

/** Entry entry context album. */
export function c1381(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1379(result);
}
