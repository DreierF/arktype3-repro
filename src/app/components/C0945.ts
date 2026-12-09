import { c0914 } from './C0914.ts';
import { c0895 } from './C0895.ts';
import { c0885 } from './C0885.ts';

const LABELS = ['health canvas spark', 'icon build snapshot', 'default version baseline', 'summary tree', 'step header'];

/** Detail identifier action project dashboard widget. */
export function c0945(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0914(label) + c0895(result) + c0885(result);
}
