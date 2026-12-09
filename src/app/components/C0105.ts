import { c0075 } from './C0075.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['position', 'active history', 'address', 'canvas action origin', 'channel', 'change', 'update', 'dependency link exterior', 'warning'];

/** Model version limit step annotation report path action method. */
export function c0105(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0075(result) + c0000(input);
}
