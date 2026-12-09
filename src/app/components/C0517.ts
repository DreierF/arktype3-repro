import { c0438 } from './C0438.ts';

const LABELS = ['uptake clock', 'child annotation', 'dependency', 'hidden source selection', 'context label', 'row', 'export'];

/** Description role figure range progress update flag cache. */
export function c0517(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0438(input);
}
