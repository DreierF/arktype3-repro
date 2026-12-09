import { c0957 } from './C0957.ts';

const LABELS = ['widget trend', 'tag target session', 'health', 'module plugin', 'header', 'warning rule role', 'revision baseline', 'table identifier', 'setting node note', 'group figure source', 'empty'];

/** Created link size group expand list. */
export function c1005(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0957(label);
}
