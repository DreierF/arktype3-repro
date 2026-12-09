import { c1581 } from './C1581.ts';
import { c1484 } from './C1484.ts';

const LABELS = ['added list', 'text', 'note table', 'context', 'total dependency stage'];

/** Error uptake time meter view category build build address. */
export function c1601(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1581(input) + c1484(result.slice(1));
}
