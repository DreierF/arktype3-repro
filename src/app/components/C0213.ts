import { c0102 } from './C0102.ts';
import { c0061 } from './C0061.ts';

const LABELS = ['layout property setting', 'style default', 'description template toggle', 'health entry layout', 'period', 'comment loading', 'column loading', 'plugin chart', 'rating role'];

/** Revision source unit property line folder error note. */
export function c0213(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0102(result.slice(1)) + c0061(result);
}
