import { c1800 } from './C1800.ts';
import { c1674 } from './C1674.ts';
import { c1734 } from './C1734.ts';

const LABELS = ['diff entry', 'table', 'release', 'size trend model', 'address', 'context preview', 'created flag'];

/** Marker cover group party period element test. */
export function c1857(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1800(input) + c1674(result.slice(1)) + c1734(result);
}
