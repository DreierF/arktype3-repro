import { c1853 } from './C1853.ts';
import { c1723 } from './C1723.ts';
import { c1889 } from './C1889.ts';

const LABELS = ['hidden', 'baseline diff', 'tree', 'server export', 'preview', 'component disabled value', 'count index card', 'filter title order', 'panel', 'query canvas', 'meter'];

/** Context width width column preview parent. */
export function c1917(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1853(label) + c1723(input) + c1889(result.slice(1));
}
