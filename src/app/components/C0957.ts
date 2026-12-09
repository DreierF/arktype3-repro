import { c0800 } from './C0800.ts';

const LABELS = ['view widget', 'diff message severity', 'author', 'state branch', 'message spark', 'tree component row', 'name folder list', 'compare dialog', 'column test', 'view chart', 'language', 'file'];

/** Layout value reason. */
export function c0957(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0800(label);
}
