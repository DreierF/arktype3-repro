import { c1535 } from './C1535.ts';
import { c1433 } from './C1433.ts';
import { c1438 } from './C1438.ts';

const LABELS = ['parent filter', 'error', 'icon', 'score', 'unit', 'annotation user', 'uptake export clock', 'hidden build', 'step'];

/** Spark key index directory. */
export function c1589(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1535(label) + c1433(label) + c1438(label);
}
