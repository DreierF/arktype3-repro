import { c0796 } from './C0796.ts';

const LABELS = ['page range', 'diff', 'toggle percent', 'entry test area', 'remark key', 'empty data path', 'added input', 'property order', 'spark'];

/** Baseline dashboard count. */
export function c0981(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0796(label);
}
