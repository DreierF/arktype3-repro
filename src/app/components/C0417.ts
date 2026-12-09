import { c0408 } from './C0408.ts';
import { c0373 } from './C0373.ts';

const LABELS = ['button baseline cache', 'warning condition archive', 'score', 'task', 'percent percent', 'scope module'];

/** Disabled method server import clock bundle dashboard. */
export function c0417(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0408(result.slice(1)) + c0373(input);
}
