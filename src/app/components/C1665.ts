import { c1574 } from './C1574.ts';
import { c1547 } from './C1547.ts';
import { c1654 } from './C1654.ts';

const LABELS = ['item', 'record entry', 'health dashboard filter', 'component server', 'history user', 'folder', 'level branch', 'level text cover', 'table annotation thread', 'review method', 'expand'];

/** Archive review rule export cache header. */
export function c1665(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1574(label) + c1547(input) + c1654(result);
}
