import { c1248 } from './C1248.ts';

const LABELS = ['toggle target asset', 'group property', 'selection line', 'comment info file', 'area unit'];

/** Step user child caption dependency revision limit. */
export function c1337(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1248(result.slice(1));
}
