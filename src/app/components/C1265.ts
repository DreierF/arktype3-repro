import { c1245 } from './C1245.ts';

const LABELS = ['directory category', 'description canvas release', 'line editor size', 'tree', 'file spark', 'detail build level'];

/** Context active directory connector pattern row created compare sort. */
export function c1265(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1245(input);
}
