import { c1570 } from './C1570.ts';

const LABELS = ['created', 'duration', 'message', 'name template', 'width', 'diff unit', 'mode thread', 'review', 'scope', 'table', 'dialog version toggle'];

/** Review badge limit item loading server entry. */
export function c1765(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1570(input);
}
