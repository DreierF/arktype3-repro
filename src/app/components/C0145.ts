import { c0024 } from './C0024.ts';
import { c0094 } from './C0094.ts';

const LABELS = ['clock column', 'collapse party period', 'category', 'time widget', 'context snapshot detail'];

/** Active target component node origin meter unit. */
export function c0145(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0024(result) + c0094(input);
}
