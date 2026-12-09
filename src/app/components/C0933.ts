import { c0830 } from './C0830.ts';
import { c0861 } from './C0861.ts';

const LABELS = ['item', 'category annotation', 'duration session anchor', 'connector marker', 'level document account', 'depth album info'];

/** Created figure album time. */
export function c0933(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0830(input) + c0861(result.slice(1));
}
