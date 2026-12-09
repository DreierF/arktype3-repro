import { c0746 } from './C0746.ts';
import { c0858 } from './C0858.ts';
import { c0693 } from './C0693.ts';

const LABELS = ['line count', 'count owner', 'type item', 'menu empty', 'marker position spark', 'node data toggle', 'total branch'];

/** Text exterior date. */
export function c0861(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0746(input) + c0858(result) + c0693(label);
}
