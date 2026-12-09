import { c1003 } from './C1003.ts';

const LABELS = ['scope', 'directory panel tree', 'session', 'update', 'height text', 'account author', 'created width added', 'panel', 'total anchor', 'warning count check', 'account', 'annotation tag alert'];

/** Origin config category. */
export function c1045(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1003(result);
}
