import { c1352 } from './C1352.ts';
import { c1337 } from './C1337.ts';

const LABELS = ['mode test', 'party method', 'data', 'height link source', 'alert warning tag', 'thread list build', 'connector', 'category reason', 'chart category branch'];

/** Link change panel owner. */
export function c1497(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1352(label) + c1337(label);
}
