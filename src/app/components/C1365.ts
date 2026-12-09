import { c1268 } from './C1268.ts';

const LABELS = ['disabled', 'unit item', 'empty source', 'total', 'card cache', 'height profile', 'path', 'layout directory query'];

/** File loading info author. */
export function c1365(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1268(result);
}
