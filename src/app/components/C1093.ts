import { c0971 } from './C0971.ts';
import { c1052 } from './C1052.ts';

const LABELS = ['view change', 'style connector', 'collapse', 'pattern pattern check', 'meter review', 'dashboard language filter', 'title', 'search exterior', 'album stage'];

/** Pattern author area page. */
export function c1093(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0971(result.slice(1)) + c1052(result);
}
