import { c0821 } from './C0821.ts';
import { c0823 } from './C0823.ts';

const LABELS = ['badge limit', 'caption label', 'type', 'diff table filter', 'branch error', 'origin total', 'field', 'spark tag', 'collapse hidden config', 'total', 'date', 'rule'];

/** Count document exterior. */
export function c1021(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0821(label) + c0823(result.slice(1));
}
